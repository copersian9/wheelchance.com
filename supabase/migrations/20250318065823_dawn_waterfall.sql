/*
  # Add User Profiles and Settings

  1. New Tables
    - `user_profiles`: Store user preferences and settings
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `display_name` (text)
      - `avatar_url` (text)
      - `preferences` (jsonb)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `wheel_stats`: Track wheel usage statistics
      - `id` (uuid, primary key)
      - `wheel_id` (uuid, references wheels)
      - `spins` (integer)
      - `last_spin` (timestamp)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for user data protection
    - Add policies for public profile viewing
*/

-- Create user_profiles table
CREATE TABLE user_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  avatar_url text,
  preferences jsonb DEFAULT '{
    "theme": "light",
    "soundEnabled": true,
    "defaultSpinDuration": 5000,
    "showAnimations": true,
    "language": "en",
    "notifications": {
      "wins": true,
      "reminders": true,
      "updates": true
    }
  }'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

-- Create wheel_stats table
CREATE TABLE wheel_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  wheel_id uuid REFERENCES wheels(id) ON DELETE CASCADE,
  spins integer DEFAULT 0,
  last_spin timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(wheel_id)
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE wheel_stats ENABLE ROW LEVEL SECURITY;

-- Policies for user_profiles
CREATE POLICY "Users can view public profiles"
  ON user_profiles
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Users can manage their own profile"
  ON user_profiles
  FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Policies for wheel_stats
CREATE POLICY "Public wheel stats are viewable"
  ON wheel_stats
  FOR SELECT
  TO public
  USING (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_stats.wheel_id
      AND wheels.is_public = true
    )
  );

CREATE POLICY "Users can view their wheel stats"
  ON wheel_stats
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM wheels
      WHERE wheels.id = wheel_stats.wheel_id
      AND wheels.user_id = auth.uid()
    )
  );

-- Create trigger to update timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_wheel_stats_updated_at
  BEFORE UPDATE ON wheel_stats
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create function to automatically create user profile
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (user_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user profile creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();