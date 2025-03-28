/*
  # Add Achievements System

  1. New Tables
    - `wheel_achievements`: Store achievement definitions
      - id, name, description, criteria, points, icon
    - `user_achievements`: Track user achievement progress
      - id, user_id, achievement_id, progress, completed_at
    - `achievement_notifications`: Store achievement notifications
      - id, user_id, achievement_id, read_at

  2. Security
    - Enable RLS on all tables
    - Add policies for public/authenticated access
    - Track achievement progress automatically
*/

-- Create wheel_achievements table
CREATE TABLE wheel_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  criteria jsonb NOT NULL,
  points integer NOT NULL DEFAULT 0,
  icon text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create user_achievements table
CREATE TABLE user_achievements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id uuid REFERENCES wheel_achievements(id) ON DELETE CASCADE,
  progress integer DEFAULT 0,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, achievement_id)
);

-- Create achievement_notifications table
CREATE TABLE achievement_notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id uuid REFERENCES wheel_achievements(id) ON DELETE CASCADE,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE wheel_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievement_notifications ENABLE ROW LEVEL SECURITY;

-- Policies for wheel_achievements
CREATE POLICY "Achievements are publicly readable"
  ON wheel_achievements
  FOR SELECT
  TO public
  USING (true);

-- Policies for user_achievements
CREATE POLICY "Users can view their own achievements"
  ON user_achievements
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Policies for achievement_notifications
CREATE POLICY "Users can manage their achievement notifications"
  ON achievement_notifications
  FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- Add update trigger for user_achievements
CREATE TRIGGER update_user_achievements_updated_at
  BEFORE UPDATE ON user_achievements
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert default achievements
INSERT INTO wheel_achievements (name, description, criteria, points, icon) VALUES
  (
    'Wheel Master',
    'Create your first wheel',
    '{"type": "create_wheel", "count": 1}',
    100,
    'award'
  ),
  (
    'Lucky Spinner',
    'Spin a wheel 10 times',
    '{"type": "spin_wheel", "count": 10}',
    200,
    'star'
  ),
  (
    'Community Builder',
    'Create 5 public wheels',
    '{"type": "create_public_wheel", "count": 5}',
    300,
    'users'
  ),
  (
    'Statistician',
    'Track stats for 100 spins',
    '{"type": "track_spins", "count": 100}',
    400,
    'bar-chart'
  ),
  (
    'Daily Spinner',
    'Spin wheels for 7 consecutive days',
    '{"type": "daily_spin", "days": 7}',
    500,
    'calendar'
  ),
  (
    'Wheel Designer',
    'Customize 10 different wheels',
    '{"type": "customize_wheel", "count": 10}',
    300,
    'palette'
  ),
  (
    'Team Leader',
    'Create 3 team generator wheels',
    '{"type": "create_team_wheel", "count": 3}',
    200,
    'users'
  ),
  (
    'Decision Expert',
    'Make 50 decisions using decision wheels',
    '{"type": "use_decision_wheel", "count": 50}',
    400,
    'check-circle'
  ),
  (
    'Prize Master',
    'Create 5 prize wheels',
    '{"type": "create_prize_wheel", "count": 5}',
    300,
    'gift'
  ),
  (
    'Wheel Explorer',
    'Try all wheel types',
    '{"type": "use_all_types", "count": 1}',
    500,
    'compass'
  );

-- Function to check and update achievements
CREATE OR REPLACE FUNCTION check_achievements()
RETURNS TRIGGER AS $$
DECLARE
  achievement_record RECORD;
  current_progress integer;
  notification_id uuid;
BEGIN
  -- Loop through relevant achievements based on the triggering action
  FOR achievement_record IN
    SELECT * FROM wheel_achievements
    WHERE criteria->>'type' = TG_ARGV[0]
  LOOP
    -- Get or create user achievement progress
    INSERT INTO user_achievements (user_id, achievement_id, progress)
    VALUES (auth.uid(), achievement_record.id, 0)
    ON CONFLICT (user_id, achievement_id) DO NOTHING;

    -- Update progress
    UPDATE user_achievements
    SET progress = progress + 1
    WHERE user_id = auth.uid()
      AND achievement_id = achievement_record.id
      AND completed_at IS NULL
    RETURNING progress INTO current_progress;

    -- Check if achievement completed
    IF current_progress >= (achievement_record.criteria->>'count')::integer THEN
      UPDATE user_achievements
      SET completed_at = now()
      WHERE user_id = auth.uid()
        AND achievement_id = achievement_record.id
        AND completed_at IS NULL;

      -- Create notification
      INSERT INTO achievement_notifications (user_id, achievement_id)
      VALUES (auth.uid(), achievement_record.id)
      RETURNING id INTO notification_id;
    END IF;
  END LOOP;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create triggers for achievement tracking
CREATE TRIGGER check_wheel_creation_achievements
  AFTER INSERT ON wheels
  FOR EACH ROW
  EXECUTE FUNCTION check_achievements('create_wheel');

CREATE TRIGGER check_wheel_spin_achievements
  AFTER INSERT ON wheel_spins
  FOR EACH ROW
  EXECUTE FUNCTION check_achievements('spin_wheel');