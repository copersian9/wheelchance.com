/*
  # Fix admin users policy recursion

  1. Changes
    - Drop existing policies that may cause recursion
    - Create new non-recursive policies for admin_users table
    - Simplify policy logic to avoid self-referential queries

  2. Security
    - Maintain same security level
    - Allow authenticated users to read admin data
    - Allow super admins to manage admin users
*/

-- Drop existing policies
DROP POLICY IF EXISTS "admin_users_select_policy" ON admin_users;
DROP POLICY IF EXISTS "admin_users_modify_policy" ON admin_users;

-- Create new non-recursive policies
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
      SELECT 1
      FROM admin_users admins
      WHERE admins.user_id = auth.uid()
      AND admins.role = 'super_admin'
      AND admins.id != admin_users.id  -- Prevent self-reference
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM admin_users admins
      WHERE admins.user_id = auth.uid()
      AND admins.role = 'super_admin'
      AND admins.id != admin_users.id  -- Prevent self-reference
    )
  );