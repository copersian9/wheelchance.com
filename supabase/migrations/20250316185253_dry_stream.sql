/*
  # Initial Schema for Spin Wheel Application

  1. New Tables
    - categories: Predefined wheel categories
    - wheels: User-created wheels with configurations
    - wheel_labels: Labels for each wheel with customization options

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated users to manage their wheels
*/

-- Create categories table
CREATE TABLE categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create wheels table
CREATE TABLE wheels (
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

-- Create wheel_labels table
CREATE TABLE wheel_labels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wheel_id uuid REFERENCES wheels(id) ON DELETE CASCADE,
  text text NOT NULL,
  color text,
  image_url text,
  position integer,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheels ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheel_labels ENABLE ROW LEVEL SECURITY;

-- Policies for categories
CREATE POLICY "Categories are publicly readable"
  ON categories
  FOR SELECT
  TO public
  USING (true);

-- Policies for wheels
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

-- Policies for wheel labels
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