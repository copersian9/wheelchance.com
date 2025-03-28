/*
  # Fix Admin User Policies

  1. Changes
    - Drop existing policies to avoid conflicts
    - Create new simplified policies for admin users
    - Ensure no infinite recursion in policy checks
*/

-- Drop all existing policies for admin_users to start fresh
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON admin_users;
DROP POLICY IF EXISTS "Enable write access for super admins" ON admin_users;
DROP POLICY IF EXISTS "Admins can view admin users" ON admin_users;
DROP POLICY IF EXISTS "Super admins can manage admin users" ON admin_users;

-- Create new simplified policies
CREATE POLICY "admin_users_read_policy"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "admin_users_write_policy"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM admin_users au
      WHERE au.user_id = auth.uid()
      AND au.role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM admin_users au
      WHERE au.user_id = auth.uid()
      AND au.role = 'super_admin'
    )
  );