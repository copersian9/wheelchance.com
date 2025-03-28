/*
  # Update Admin User Credentials

  1. Changes
    - Update admin user email to engcadco@gmail.com
    - Update admin user password to Mack999>
    - Maintain existing admin permissions and roles
*/

DO $$
DECLARE
  admin_id uuid;
BEGIN
  -- Get the admin user ID
  SELECT id INTO admin_id
  FROM auth.users
  WHERE email = 'admin@wheelchance.com';

  -- Update the admin user's email and password
  UPDATE auth.users
  SET 
    email = 'engcadco@gmail.com',
    encrypted_password = crypt('Mack999>', gen_salt('bf'))
  WHERE id = admin_id;

  -- Ensure the email is marked as confirmed
  UPDATE auth.users
  SET email_confirmed_at = now()
  WHERE id = admin_id;
END $$;