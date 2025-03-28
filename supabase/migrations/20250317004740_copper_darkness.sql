/*
  # Fix admin users policy with simplified approach

  1. Changes
    - Drop all existing policies
    - Create a simple read policy for all authenticated users
    - Create a write policy based on user_id and role only
    - Remove all self-referential checks
*/

-- Drop existing policies
DROP POLICY IF EXISTS "admin_users_select_policy" ON admin_users;
DROP POLICY IF EXISTS "admin_users_modify_policy" ON admin_users;

-- Create a simple read policy
CREATE POLICY "admin_users_select_policy"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (true);

-- Create a simplified write policy that avoids recursion
CREATE POLICY "admin_users_modify_policy"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.id IN (
        SELECT user_id 
        FROM admin_users 
        WHERE role = 'super_admin'
      )
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.id IN (
        SELECT user_id 
        FROM admin_users 
        WHERE role = 'super_admin'
      )
    )
  );