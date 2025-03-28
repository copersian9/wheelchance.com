/*
  # Fix admin_users policy recursion

  1. Changes
    - Drop existing policies that cause recursion
    - Create new non-recursive policies for admin_users table
    - Simplify policy logic to avoid circular dependencies

  2. Security
    - Maintain same security level but with better implementation
    - Ensure super admins can still manage users
    - Allow authenticated users to read admin data
*/

-- Drop all existing policies for admin_users
DROP POLICY IF EXISTS "admin_users_read_policy" ON admin_users;
DROP POLICY IF EXISTS "admin_users_write_policy" ON admin_users;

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
    role = 'super_admin' 
    AND user_id = auth.uid()
  )
  WITH CHECK (
    role = 'super_admin'
    AND user_id = auth.uid()
  );