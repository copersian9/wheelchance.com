/*
  # Add Wheel History and Statistics

  1. New Tables
    - `wheel_spins`: Track individual spin results
      - id (uuid, primary key)
      - wheel_id (uuid, references wheels)
      - user_id (uuid, references auth.users)
      - winner_label (text)
      - spin_duration (integer)
      - created_at (timestamptz)

  2. Security
    - Enable RLS on wheel_spins table
    - Add policies for authenticated users
    - Add policies for public wheels
*/

-- Create wheel_spins table
CREATE TABLE wheel_spins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wheel_id uuid REFERENCES wheels(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id),
  winner_label text NOT NULL,
  spin_duration integer,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE wheel_spins ENABLE ROW LEVEL SECURITY;

-- Policies for wheel_spins
CREATE POLICY "Users can view spins for public wheels"
  ON wheel_spins
  FOR SELECT
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_spins.wheel_id
      AND wheels.is_public = true
    )
  );

CREATE POLICY "Users can view their own spins"
  ON wheel_spins
  FOR SELECT
  TO authenticated
  USING (
    user_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_spins.wheel_id
      AND wheels.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create spin records"
  ON wheel_spins
  FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = auth.uid()
  );