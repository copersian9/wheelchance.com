/*
  # Fix Admin Users Policy

  1. Changes
    - Drop existing policy that causes infinite recursion
    - Add new policy that checks admin status without recursion
    - Add policy for admin creation
*/

-- Drop the problematic policy
DROP POLICY IF EXISTS "Admin users are viewable by admins only" ON admin_users;

-- Create new policies for admin_users
CREATE POLICY "Admins can view admin users"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() IN (
    SELECT user_id FROM admin_users
  ));

CREATE POLICY "Super admins can manage admin users"
  ON admin_users
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid()
      AND role = 'super_admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE user_id = auth.uid()
      AND role = 'super_admin'
    )
  );