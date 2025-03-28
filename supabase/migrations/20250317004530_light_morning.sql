/*
  # Fix admin users policy recursion

  1. Changes
    - Drop existing policies that cause recursion
    - Create new simplified policies with proper checks
    - Use a different approach to verify super admin status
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

-- Create a policy for modifications that uses a direct user_id check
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
      AND admins.id != COALESCE(admin_users.id, '00000000-0000-0000-0000-000000000000'::uuid)
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM admin_users admins
      WHERE admins.user_id = auth.uid()
      AND admins.role = 'super_admin'
      AND admins.id != COALESCE(admin_users.id, '00000000-0000-0000-0000-000000000000'::uuid)
    )
  );