/*
  # Fix table dependencies and add missing tables

  1. Changes
    - Drop existing tables to handle dependencies properly
    - Recreate tables in correct order
    - Add missing indexes and constraints
*/

-- Drop existing tables in reverse dependency order
DROP TABLE IF EXISTS wheel_labels CASCADE;
DROP TABLE IF EXISTS wheels CASCADE;
DROP TABLE IF EXISTS categories CASCADE;

-- Recreate tables in correct order
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wheels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  category_id uuid REFERENCES categories(id),
  user_id uuid REFERENCES auth.users(id),
  is_public boolean DEFAULT true,
  settings jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wheel_labels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wheel_id uuid REFERENCES wheels(id) ON DELETE CASCADE,
  text text NOT NULL,
  color text,
  image_url text,
  position integer,
  created_at timestamptz DEFAULT now()
);

-- Add indexes
CREATE INDEX IF NOT EXISTS idx_wheels_user_id ON wheels(user_id);
CREATE INDEX IF NOT EXISTS idx_wheels_category_id ON wheels(category_id);
CREATE INDEX IF NOT EXISTS idx_wheel_labels_wheel_id ON wheel_labels(wheel_id);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheels ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheel_labels ENABLE ROW LEVEL SECURITY;

-- Add policies
CREATE POLICY "Categories are publicly readable"
  ON categories
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Public wheels are readable by everyone"
  ON wheels
  FOR SELECT
  TO public
  USING (is_public = true);

CREATE POLICY "Users can manage their own wheels"
  ON wheels
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Wheel labels are readable with wheel"
  ON wheel_labels
  FOR SELECT
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_labels.wheel_id
      AND (wheels.is_public = true OR wheels.user_id = auth.uid())
    )
  );

CREATE POLICY "Users can manage their wheel labels"
  ON wheel_labels
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_labels.wheel_id
      AND wheels.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_labels.wheel_id
      AND wheels.user_id = auth.uid()
    )
  );