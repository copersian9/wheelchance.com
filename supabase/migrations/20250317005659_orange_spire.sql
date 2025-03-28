/*
  # Fix admin users policy with direct auth check

  1. Changes
    - Drop existing policies
    - Create a simple read policy for all authenticated users
    - Create a write policy that checks auth.uid() directly against a subquery
    - Avoid any self-referential checks in the policy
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

-- Create a write policy that checks against a separate subquery
CREATE POLICY "admin_users_modify_policy"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM (
        SELECT user_id
        FROM admin_users
        WHERE role = 'super_admin'
      ) AS super_admins
      WHERE super_admins.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM (
        SELECT user_id
        FROM admin_users
        WHERE role = 'super_admin'
      ) AS super_admins
      WHERE super_admins.user_id = auth.uid()
    )
  );