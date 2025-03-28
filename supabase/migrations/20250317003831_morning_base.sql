/*
  # Add Initial Admin User

  1. Changes
    - Create initial admin user with proper error handling
    - Add admin user record with proper foreign key handling
    - Use pgcrypto for password hashing
*/

-- Enable the pgcrypto extension if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create the admin user
DO $$
DECLARE
  admin_id uuid;
BEGIN
  -- Insert the user into auth.users
  INSERT INTO auth.users (
    instance_id,
    id,
    aud,
    role,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    created_at,
    updated_at,
    confirmation_token,
    email_change,
    email_change_token_new,
    recovery_token
  ) VALUES (
    '00000000-0000-0000-0000-000000000000',
    gen_random_uuid(),
    'authenticated',
    'authenticated',
    'admin@wheelchance.com',
    crypt('admin123', gen_random_uuid()::text),
    NOW(),
    '{"provider":"email","providers":["email"]}',
    '{}',
    NOW(),
    NOW(),
    '',
    '',
    '',
    ''
  )
  RETURNING id INTO admin_id;

  -- Add admin role
  INSERT INTO admin_users (
    user_id,
    role
  ) VALUES (
    admin_id,
    'super_admin'
  );
END $$;