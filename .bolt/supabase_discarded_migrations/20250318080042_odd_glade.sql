/*
  # Fix Admin Roles Materialized View Refresh

  1. Changes
    - Add unique index to admin_roles materialized view
    - Drop and recreate materialized view with proper structure
    - Update refresh function to use non-concurrent refresh
    - Create new admin user with proper role

  2. Security
    - Maintain proper access control
    - Keep audit trail functionality
*/

-- First drop the trigger that might cause issues
DROP TRIGGER IF EXISTS refresh_admin_roles_trigger ON admin_users;

-- Drop the existing materialized view
DROP MATERIALIZED VIEW IF EXISTS admin_roles;

-- Recreate the materialized view with proper structure
CREATE MATERIALIZED VIEW admin_roles AS
SELECT DISTINCT user_id, role
FROM admin_users
WHERE role = 'super_admin';

-- Create unique index on user_id to support concurrent refresh
CREATE UNIQUE INDEX admin_roles_user_id_idx ON admin_roles (user_id);

-- Update the refresh function to use non-concurrent refresh
CREATE OR REPLACE FUNCTION refresh_admin_roles()
RETURNS TRIGGER AS $$
BEGIN
  REFRESH MATERIALIZED VIEW admin_roles;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Recreate the trigger
CREATE TRIGGER refresh_admin_roles_trigger
AFTER INSERT OR UPDATE OR DELETE ON admin_users
FOR EACH STATEMENT
EXECUTE FUNCTION refresh_admin_roles();

-- Delete existing admin records to start fresh
DELETE FROM admin_users WHERE role = 'super_admin';
DELETE FROM auth.users WHERE email = 'admin@wheelchance.com';

-- Create new admin user
DO $$
DECLARE
  admin_id uuid;
BEGIN
  -- Insert auth user
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    email_change,
    email_change_token_new,
    recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    'admin@wheelchance.com',
    crypt('admin123', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}',
    '{"name":"Admin User"}',
    now(),
    now(),
    '',
    '',
    '',
    ''
  ) RETURNING id INTO admin_id;

  -- Insert admin role
  INSERT INTO admin_users (user_id, role)
  VALUES (admin_id, 'super_admin');
END $$;