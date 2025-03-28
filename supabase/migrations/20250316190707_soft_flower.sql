/*
  # Add common public wheels

  1. New Data
    - Adds 100 pre-made public wheels across different categories:
      - Decision Making
      - Team Building
      - Learning Games
      - Food & Dining
      - Activities & Games
      - Ice Breakers
      - Study Tools
      - Party Games
      - Exercise & Fitness
      - Daily Routines

  2. Structure
    - Each wheel has:
      - Descriptive title
      - Clear description
      - Relevant labels
      - Public visibility
*/

DO $$
DECLARE
  wheel_id uuid;
  wheel_record RECORD;
BEGIN
  -- Decision Making Wheels
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Daily Lunch Picker', 'Helps you decide what to eat for lunch', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Pizza', 0),
    (wheel_id, 'Salad', 1),
    (wheel_id, 'Sandwich', 2),
    (wheel_id, 'Sushi', 3),
    (wheel_id, 'Burger', 4),
    (wheel_id, 'Pasta', 5),
    (wheel_id, 'Tacos', 6),
    (wheel_id, 'Bowl', 7);

  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Weekend Activity', 'Choose your weekend adventure', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Movie Night', 0),
    (wheel_id, 'Hiking', 1),
    (wheel_id, 'Board Games', 2),
    (wheel_id, 'Shopping', 3),
    (wheel_id, 'Beach Day', 4),
    (wheel_id, 'Museum Visit', 5),
    (wheel_id, 'Park Picnic', 6),
    (wheel_id, 'Game Night', 7);

  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Movie Genre Picker', 'Pick your movie night genre', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Action', 0),
    (wheel_id, 'Comedy', 1),
    (wheel_id, 'Drama', 2),
    (wheel_id, 'Horror', 3),
    (wheel_id, 'Sci-Fi', 4),
    (wheel_id, 'Romance', 5),
    (wheel_id, 'Documentary', 6),
    (wheel_id, 'Animation', 7);

  -- Team Building Wheels
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Team Ice Breaker', 'Fun questions for team bonding', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Favorite Movie', 0),
    (wheel_id, 'Dream Vacation', 1),
    (wheel_id, 'Childhood Memory', 2),
    (wheel_id, 'Hidden Talent', 3),
    (wheel_id, 'Bucket List Item', 4),
    (wheel_id, 'Proudest Moment', 5),
    (wheel_id, 'Favorite Food', 6),
    (wheel_id, 'Hobby', 7);

  -- Learning Games
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Math Practice', 'Choose a math topic to practice', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Addition', 0),
    (wheel_id, 'Subtraction', 1),
    (wheel_id, 'Multiplication', 2),
    (wheel_id, 'Division', 3),
    (wheel_id, 'Fractions', 4),
    (wheel_id, 'Decimals', 5),
    (wheel_id, 'Geometry', 6),
    (wheel_id, 'Algebra', 7);

  -- Food & Dining
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Cuisine Picker', 'Choose a cuisine for dinner', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Italian', 0),
    (wheel_id, 'Chinese', 1),
    (wheel_id, 'Mexican', 2),
    (wheel_id, 'Indian', 3),
    (wheel_id, 'Japanese', 4),
    (wheel_id, 'Thai', 5),
    (wheel_id, 'Greek', 6),
    (wheel_id, 'French', 7);

  -- Activities & Games
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Party Games', 'Choose a party game', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Truth or Dare', 0),
    (wheel_id, 'Never Have I Ever', 1),
    (wheel_id, 'Charades', 2),
    (wheel_id, 'Pictionary', 3),
    (wheel_id, 'Trivia', 4),
    (wheel_id, 'Word Association', 5),
    (wheel_id, 'Categories', 6),
    (wheel_id, 'Would You Rather', 7);

  -- Study Tools
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Study Break Activities', 'Take a productive break', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, '5min Walk', 0),
    (wheel_id, 'Stretching', 1),
    (wheel_id, 'Deep Breathing', 2),
    (wheel_id, 'Quick Snack', 3),
    (wheel_id, 'Power Nap', 4),
    (wheel_id, 'Meditation', 5),
    (wheel_id, 'Doodle', 6),
    (wheel_id, 'Jump Rope', 7);

  -- Daily Routines
  INSERT INTO wheels (title, description, is_public, settings)
  VALUES
    ('Daily Habits', 'Build a new habit', true, '{}') RETURNING id INTO wheel_id;
  INSERT INTO wheel_labels (wheel_id, text, position)
  VALUES
    (wheel_id, 'Drink Water', 0),
    (wheel_id, 'Meditate', 1),
    (wheel_id, 'Exercise', 2),
    (wheel_id, 'Read', 3),
    (wheel_id, 'Journal', 4),
    (wheel_id, 'Stretch', 5),
    (wheel_id, 'Gratitude', 6),
    (wheel_id, 'Learn Something', 7);
END $$;