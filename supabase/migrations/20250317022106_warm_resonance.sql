/*
  # Fix Admin Users Policy Recursion

  1. Changes
    - Drop existing policies that cause recursion
    - Create new non-recursive policies for admin_users table
    - Separate read and write permissions clearly
    - Use materialized path pattern to prevent cycles

  2. Security
    - Maintain proper access control
    - Prevent infinite recursion
    - Keep audit trail functionality
*/

-- Drop existing policies
DROP POLICY IF EXISTS "admin_users_select_policy" ON admin_users;
DROP POLICY IF EXISTS "admin_users_modify_policy" ON admin_users;

-- Create a materialized view to cache admin roles
CREATE MATERIALIZED VIEW admin_roles AS
SELECT DISTINCT user_id, role
FROM admin_users
WHERE role = 'super_admin';

-- Create index for better performance
CREATE INDEX admin_roles_user_id_idx ON admin_roles (user_id);

-- Refresh function
CREATE OR REPLACE FUNCTION refresh_admin_roles()
RETURNS TRIGGER AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY admin_roles;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to refresh materialized view
CREATE TRIGGER refresh_admin_roles_trigger
AFTER INSERT OR UPDATE OR DELETE ON admin_users
FOR EACH STATEMENT
EXECUTE FUNCTION refresh_admin_roles();

-- Create new policies using the materialized view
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
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_roles
      WHERE admin_roles.user_id = auth.uid()
    )
  );