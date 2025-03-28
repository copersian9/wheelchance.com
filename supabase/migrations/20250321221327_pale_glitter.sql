/*
  # Add backup type field to backups table

  1. Changes
    - Add backup_type column to backups table
    - Add compression_level column to backups table
    - Update existing policies and triggers
*/

-- Add new columns to backups table
ALTER TABLE backups 
ADD COLUMN IF NOT EXISTS backup_type text CHECK (backup_type IN ('full', 'data', 'settings')) DEFAULT 'full',
ADD COLUMN IF NOT EXISTS compression_level text CHECK (compression_level IN ('fast', 'normal', 'max')) DEFAULT 'normal';

-- Update backup policies
DROP POLICY IF EXISTS "Backups are manageable by super admins only" ON backups;

CREATE POLICY "Backups are manageable by super admins only"
  ON backups
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
      AND au.role = 'super_admin'
    )
  );

-- Create function to handle backup validation
CREATE OR REPLACE FUNCTION validate_backup()
RETURNS TRIGGER AS $$
BEGIN
  -- Ensure backup name follows convention
  IF NEW.name !~ '^backup-[a-zA-Z]+-[0-9T-]+$' THEN
    RAISE EXCEPTION 'Invalid backup name format';
  END IF;

  -- Validate file path
  IF NEW.file_path !~ '^/backups/.*\.(sql|gz)$' THEN
    RAISE EXCEPTION 'Invalid backup file path';
  END IF;

  -- Set default backup type if not specified
  IF NEW.backup_type IS NULL THEN
    NEW.backup_type := 'full';
  END IF;

  -- Set default compression level if not specified
  IF NEW.compression_level IS NULL THEN
    NEW.compression_level := 'normal';
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for backup validation
DROP TRIGGER IF EXISTS validate_backup_trigger ON backups;

CREATE TRIGGER validate_backup_trigger
  BEFORE INSERT OR UPDATE ON backups
  FOR EACH ROW
  EXECUTE FUNCTION validate_backup();

-- Add audit logging for backup operations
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
    NEW.created_by,
    TG_OP,
    'backups',
    NEW.id,
    jsonb_build_object(
      'backup_type', NEW.backup_type,
      'compression_level', NEW.compression_level,
      'size_bytes', NEW.size_bytes,
      'operation_time', now()
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for backup operation logging
DROP TRIGGER IF EXISTS log_backup_operation_trigger ON backups;

CREATE TRIGGER log_backup_operation_trigger
  AFTER INSERT OR UPDATE ON backups
  FOR EACH ROW
  EXECUTE FUNCTION log_backup_operation();