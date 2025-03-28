/*
  # Admin Panel Schema

  1. New Tables
    - `admin_users`: Store admin credentials and permissions
    - `backups`: Track system backups
    - `blog_posts`: Store blog articles
    - `blog_categories`: Categorize blog posts
    - `audit_logs`: Track admin actions

  2. Security
    - Enable RLS on all tables
    - Add policies for admin access
    - Add policies for public blog access
*/

-- Create admin_users table
CREATE TABLE admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  role text NOT NULL CHECK (role IN ('super_admin', 'admin', 'editor')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create backups table
CREATE TABLE backups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  file_path text NOT NULL,
  size_bytes bigint NOT NULL,
  created_by uuid REFERENCES admin_users(id),
  created_at timestamptz DEFAULT now(),
  restored_at timestamptz,
  restored_by uuid REFERENCES admin_users(id)
);

-- Create blog_categories table
CREATE TABLE blog_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  content text NOT NULL,
  excerpt text,
  category_id uuid REFERENCES blog_categories(id),
  author_id uuid REFERENCES admin_users(id),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create audit_logs table
CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id uuid REFERENCES admin_users(id),
  action text NOT NULL,
  table_name text NOT NULL,
  record_id uuid NOT NULL,
  changes jsonb,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE backups ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Admin users policies
CREATE POLICY "Admin users are viewable by admins only"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
    )
  );

-- Backups policies
CREATE POLICY "Backups are manageable by super admins only"
  ON backups
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
      AND au.role = 'super_admin'
    )
  );

-- Blog categories policies
CREATE POLICY "Blog categories are readable by everyone"
  ON blog_categories
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Blog categories are manageable by admins"
  ON blog_categories
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
    )
  );

-- Blog posts policies
CREATE POLICY "Published blog posts are readable by everyone"
  ON blog_posts
  FOR SELECT
  TO public
  USING (status = 'published');

CREATE POLICY "Blog posts are manageable by admins"
  ON blog_posts
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
    )
  );

-- Audit logs policies
CREATE POLICY "Audit logs are viewable by admins only"
  ON audit_logs
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users au
      WHERE au.user_id = auth.uid()
    )
  );

-- Create function to automatically create audit logs
CREATE OR REPLACE FUNCTION create_audit_log()
RETURNS TRIGGER AS $$
DECLARE
  admin_user_id uuid;
  changes jsonb;
BEGIN
  -- Get admin user id
  SELECT id INTO admin_user_id
  FROM admin_users
  WHERE user_id = auth.uid();

  -- Calculate changes
  IF TG_OP = 'DELETE' THEN
    changes = to_jsonb(OLD);
  ELSIF TG_OP = 'UPDATE' THEN
    changes = jsonb_build_object(
      'old', to_jsonb(OLD),
      'new', to_jsonb(NEW)
    );
  ELSE
    changes = to_jsonb(NEW);
  END IF;

  -- Insert audit log
  INSERT INTO audit_logs (
    admin_id,
    action,
    table_name,
    record_id,
    changes
  ) VALUES (
    admin_user_id,
    TG_OP,
    TG_TABLE_NAME,
    CASE
      WHEN TG_OP = 'DELETE' THEN OLD.id
      ELSE NEW.id
    END,
    changes
  );

  RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create triggers for audit logging
CREATE TRIGGER blog_posts_audit
  AFTER INSERT OR UPDATE OR DELETE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION create_audit_log();

CREATE TRIGGER blog_categories_audit
  AFTER INSERT OR UPDATE OR DELETE ON blog_categories
  FOR EACH ROW EXECUTE FUNCTION create_audit_log();

CREATE TRIGGER backups_audit
  AFTER INSERT OR UPDATE OR DELETE ON backups
  FOR EACH ROW EXECUTE FUNCTION create_audit_log();

-- Create function to handle user password reset
CREATE OR REPLACE FUNCTION admin_reset_user_password(
  user_email text,
  new_password text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Check if the executing user is an admin
  IF NOT EXISTS (
    SELECT 1 FROM admin_users
    WHERE user_id = auth.uid()
    AND role IN ('super_admin', 'admin')
  ) THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  -- Update the user's password
  UPDATE auth.users
  SET encrypted_password = crypt(new_password, gen_salt('bf'))
  WHERE email = user_email;
END;
$$;