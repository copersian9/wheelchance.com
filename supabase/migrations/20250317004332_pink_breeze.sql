/*
  # Fix admin users query issue

  1. Changes
    - Drop existing policies that may interfere
    - Create simplified policies for admin_users table
    - Ensure single row queries work correctly

  2. Security
    - Maintain same security level
    - Allow authenticated users to read admin data
    - Allow super admins to manage admin users
*/

-- Drop existing policies
DROP POLICY IF EXISTS "admin_users_select_policy" ON admin_users;
DROP POLICY IF EXISTS "admin_users_modify_policy" ON admin_users;

-- Create new simplified policies
CREATE POLICY "admin_users_select_policy"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "admin_users_modify_policy"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au2
      WHERE au2.user_id = auth.uid()
      AND au2.role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users au2
      WHERE au2.user_id = auth.uid()
      AND au2.role = 'super_admin'
    )
  );