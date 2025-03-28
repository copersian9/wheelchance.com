/*
  # Fix Backup System and Add Status Tracking

  1. Changes
    - Add status column to backups table
    - Add proper error handling
    - Add backup operation tracking
    - Add backup validation
    - Add backup completion checks

  2. Security
    - Validate backup operations
    - Track backup status
    - Log all operations
*/

-- Add status column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'backups' AND column_name = 'status'
  ) THEN
    ALTER TABLE backups 
    ADD COLUMN status text NOT NULL DEFAULT 'pending' 
    CHECK (status IN ('pending', 'in_progress', 'completed', 'failed'));
  END IF;
END $$;

-- Create or replace backup validation function
CREATE OR REPLACE FUNCTION validate_backup()
RETURNS TRIGGER AS $$
BEGIN
  -- Validate backup name format
  IF NEW.name !~ '^backup-[a-zA-Z]+-[0-9T-]+$' THEN
    NEW.status := 'failed';
    RAISE WARNING 'Invalid backup name format: %', NEW.name;
    RETURN NEW;
  END IF;

  -- Validate backup type
  IF NEW.backup_type NOT IN ('full', 'data', 'settings') THEN
    NEW.status := 'failed';
    RAISE WARNING 'Invalid backup type: %', NEW.backup_type;
    RETURN NEW;
  END IF;

  -- Validate compression level
  IF NEW.compression_level NOT IN ('fast', 'normal', 'max') THEN
    NEW.status := 'failed';
    RAISE WARNING 'Invalid compression level: %', NEW.compression_level;
    RETURN NEW;
  END IF;

  -- Set initial status for new backups
  IF TG_OP = 'INSERT' THEN
    NEW.status := 'pending';
  END IF;

  -- Generate file path if not set
  IF NEW.file_path IS NULL THEN
    NEW.file_path := '/backups/' || NEW.backup_type || '/' || NEW.name || 
      CASE WHEN NEW.compression_level = 'fast' THEN '.sql' ELSE '.gz' END;
  END IF;

  -- Calculate estimated size if not set
  IF NEW.size_bytes IS NULL OR NEW.size_bytes = 0 THEN
    -- Get approximate table sizes based on backup type
    SELECT CASE NEW.backup_type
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
    END * CASE NEW.compression_level
      WHEN 'fast' THEN 0.7
      WHEN 'normal' THEN 0.5
      WHEN 'max' THEN 0.3
    END INTO NEW.size_bytes;
  END IF;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    NEW.status := 'failed';
    RAISE WARNING 'Backup validation failed: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create or replace backup operation logging function
CREATE OR REPLACE FUNCTION log_backup_operation()
RETURNS TRIGGER AS $$
BEGIN
  -- Log the backup operation
  INSERT INTO audit_logs (
    admin_id,
    action,
    table_name,
    record_id,
    changes
  ) VALUES (
    NEW.created_by,
    CASE 
      WHEN TG_OP = 'INSERT' THEN 'CREATE'
      WHEN NEW.status = 'completed' THEN 'COMPLETE'
      WHEN NEW.status = 'failed' THEN 'FAIL'
      ELSE 'UPDATE'
    END,
    'backups',
    NEW.id,
    jsonb_build_object(
      'backup_type', NEW.backup_type,
      'compression_level', NEW.compression_level,
      'status', NEW.status,
      'size_bytes', NEW.size_bytes,
      'operation_time', now()
    )
  );

  -- Notify of backup completion or failure
  IF NEW.status = 'completed' THEN
    RAISE NOTICE 'Backup completed successfully: %', NEW.name;
  ELSIF NEW.status = 'failed' THEN
    RAISE WARNING 'Backup failed: %', NEW.name;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Recreate triggers
DROP TRIGGER IF EXISTS validate_backup_trigger ON backups;
DROP TRIGGER IF EXISTS log_backup_operation_trigger ON backups;

CREATE TRIGGER validate_backup_trigger
  BEFORE INSERT OR UPDATE ON backups
  FOR EACH ROW
  EXECUTE FUNCTION validate_backup();

CREATE TRIGGER log_backup_operation_trigger
  AFTER INSERT OR UPDATE ON backups
  FOR EACH ROW
  EXECUTE FUNCTION log_backup_operation();

-- Add index for faster status queries
CREATE INDEX IF NOT EXISTS idx_backups_status ON backups(status);

-- Update existing backups to have a status if they don't
UPDATE backups 
SET status = 'completed' 
WHERE status IS NULL AND restored_at IS NULL;

UPDATE backups 
SET status = 'failed' 
WHERE status IS NULL AND restored_at IS NOT NULL;