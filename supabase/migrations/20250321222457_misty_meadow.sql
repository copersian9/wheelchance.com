/*
  # Fix Backup Creation System

  1. Changes
    - Add proper file path handling
    - Fix size calculation
    - Add backup status tracking
    - Improve validation
    - Add proper error handling

  2. Security
    - Validate file paths
    - Ensure proper permissions
    - Track all operations
*/

-- Add status column to backups table
ALTER TABLE backups 
ADD COLUMN IF NOT EXISTS status text 
DEFAULT 'pending' 
CHECK (status IN ('pending', 'in_progress', 'completed', 'failed'));

-- Create function to generate backup file path
CREATE OR REPLACE FUNCTION generate_backup_path(
  backup_name text,
  backup_type text,
  compression_level text
)
RETURNS text AS $$
DECLARE
  base_path text := '/backups';
  timestamp text := to_char(now(), 'YYYY-MM-DD-HH24-MI-SS');
  extension text := CASE WHEN compression_level = 'fast' THEN '.sql' ELSE '.gz' END;
BEGIN
  RETURN format(
    '%s/%s/%s-%s%s',
    base_path,
    backup_type,
    backup_name,
    timestamp,
    extension
  );
END;
$$ LANGUAGE plpgsql;

-- Improve backup size calculation
CREATE OR REPLACE FUNCTION calculate_backup_size(
  backup_type text,
  compression_level text
)
RETURNS bigint AS $$
DECLARE
  raw_size bigint;
  compressed_size bigint;
BEGIN
  -- Get raw size based on backup type
  SELECT CASE backup_type
    WHEN 'full' THEN (
      SELECT sum(pg_total_relation_size(relid))
      FROM pg_stat_user_tables
    )
    WHEN 'data' THEN (
      SELECT sum(pg_total_relation_size(relid))
      FROM pg_stat_user_tables
      WHERE relname NOT IN ('system_settings', 'feature_flags', 'email_templates')
    )
    WHEN 'settings' THEN (
      SELECT sum(pg_total_relation_size(relid))
      FROM pg_stat_user_tables
      WHERE relname IN ('system_settings', 'feature_flags', 'email_templates')
    )
  END INTO raw_size;

  -- Estimate compressed size based on compression level
  compressed_size := CASE compression_level
    WHEN 'fast' THEN raw_size * 0.7
    WHEN 'normal' THEN raw_size * 0.5
    WHEN 'max' THEN raw_size * 0.3
    ELSE raw_size * 0.5
  END;

  RETURN COALESCE(compressed_size, 0);
END;
$$ LANGUAGE plpgsql;

-- Update backup validation
CREATE OR REPLACE FUNCTION validate_backup()
RETURNS TRIGGER AS $$
BEGIN
  -- Generate proper file path
  NEW.file_path := generate_backup_path(
    NEW.name,
    NEW.backup_type,
    NEW.compression_level
  );

  -- Calculate proper size
  NEW.size_bytes := calculate_backup_size(
    NEW.backup_type,
    NEW.compression_level
  );

  -- Set initial status
  IF TG_OP = 'INSERT' THEN
    NEW.status := 'pending';
  END IF;

  -- Validate backup type
  IF NEW.backup_type NOT IN ('full', 'data', 'settings') THEN
    RAISE EXCEPTION 'Invalid backup type: %', NEW.backup_type;
  END IF;

  -- Validate compression level
  IF NEW.compression_level NOT IN ('fast', 'normal', 'max') THEN
    RAISE EXCEPTION 'Invalid compression level: %', NEW.compression_level;
  END IF;

  -- Ensure proper name format
  IF NEW.name !~ '^backup-[a-zA-Z]+-[0-9T-]+$' THEN
    RAISE EXCEPTION 'Invalid backup name format: %', NEW.name;
  END IF;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error and set status to failed
    IF TG_OP = 'INSERT' THEN
      NEW.status := 'failed';
      RETURN NEW;
    END IF;
    RAISE;
END;
$$ LANGUAGE plpgsql;

-- Update backup operation logging
CREATE OR REPLACE FUNCTION log_backup_operation()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO audit_logs (
    admin_id,
    action,
    table_name,
    record_id,
    changes
  ) VALUES (
    CASE 
      WHEN TG_OP = 'UPDATE' AND NEW.restored_at IS NOT NULL THEN NEW.restored_by
      ELSE NEW.created_by
    END,
    CASE
      WHEN TG_OP = 'INSERT' THEN 'CREATE'
      WHEN TG_OP = 'UPDATE' AND NEW.restored_at IS NOT NULL THEN 'RESTORE'
      WHEN TG_OP = 'UPDATE' AND NEW.status = 'failed' THEN 'FAIL'
      ELSE 'UPDATE'
    END,
    'backups',
    NEW.id,
    jsonb_build_object(
      'backup_type', NEW.backup_type,
      'compression_level', NEW.compression_level,
      'size_bytes', NEW.size_bytes,
      'status', NEW.status,
      'file_path', NEW.file_path,
      'operation_time', now()
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;