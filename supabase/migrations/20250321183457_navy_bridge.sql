/*
  # Add Pre-made Wheel Templates

  1. New Data
    - Add comprehensive set of categories
    - Add pre-made wheels for each category
    - Include popular wheel templates

  2. Categories Added
    - Education
    - Games
    - Food & Drinks
    - Business
    - Party
    - Sports
    - Random Choice
    - Names & People
*/

-- Clear existing data
TRUNCATE categories CASCADE;

-- Insert categories
INSERT INTO categories (name, description) VALUES
  ('Education', 'Educational wheels for teachers and students'),
  ('Games', 'Fun game wheels and random selectors'),
  ('Food & Drinks', 'Food and drink related wheels'),
  ('Business', 'Professional and business wheels'),
  ('Party', 'Party games and activities'),
  ('Sports', 'Sports and exercise wheels'),
  ('Random Choice', 'General decision making wheels'),
  ('Names & People', 'Name pickers and team generators');

-- Function to get category ID
CREATE OR REPLACE FUNCTION get_category_id(category_name text)
RETURNS uuid
LANGUAGE sql
AS $$
  SELECT id FROM categories WHERE name = category_name;
$$;

-- Education Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Classroom Jobs',
    'Assign classroom tasks to students',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Line Leader',
  'Door Holder',
  'Paper Passer',
  'Board Cleaner',
  'Calendar Helper',
  'Attendance Helper',
  'Library Monitor',
  'Tech Helper',
  'Plant Waterer',
  'Supply Manager'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Reading Groups',
    'Organize students into reading groups',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Red Group',
  'Blue Group',
  'Green Group',
  'Yellow Group',
  'Purple Group',
  'Orange Group'
]) WITH ORDINALITY AS t(label, position);

-- Games Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Truth or Dare',
    'Classic party game wheel',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Truth',
  'Dare',
  'Truth',
  'Dare',
  'Double Dare',
  'Triple Truth'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Charades Topics',
    'Topics for playing charades',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Movies',
  'TV Shows',
  'Animals',
  'Sports',
  'Jobs',
  'Emotions',
  'Food',
  'Activities'
]) WITH ORDINALITY AS t(label, position);

-- Food & Drinks Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Restaurant Picker',
    'Choose where to eat',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Pizza Place',
  'Mexican Food',
  'Chinese Food',
  'Burger Joint',
  'Italian Restaurant',
  'Sushi Bar',
  'Indian Food',
  'Thai Restaurant',
  'Sandwich Shop',
  'Salad Bar'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Drink Mixer',
    'Random drink selection',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Mojito',
  'Margarita',
  'Cosmopolitan',
  'Moscow Mule',
  'Old Fashioned',
  'Gin & Tonic',
  'Martini',
  'Daiquiri'
]) WITH ORDINALITY AS t(label, position);

-- Business Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Meeting Topics',
    'Random meeting discussion topics',
    get_category_id('Business'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Project Updates',
  'Team Building',
  'Process Improvement',
  'Client Feedback',
  'Innovation Ideas',
  'Training Needs',
  'Resource Planning',
  'Goal Setting'
]) WITH ORDINALITY AS t(label, position);

-- Party Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Party Games',
    'Choose your next party game',
    get_category_id('Party'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Pictionary',
  'Charades',
  'Trivia',
  'Never Have I Ever',
  'Karaoke',
  'Dance Contest',
  'Word Association',
  'Two Truths One Lie'
]) WITH ORDINALITY AS t(label, position);

-- Sports Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Workout Generator',
    'Random exercise selector',
    get_category_id('Sports'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Push-ups',
  'Squats',
  'Lunges',
  'Burpees',
  'Mountain Climbers',
  'Jumping Jacks',
  'Plank',
  'Sit-ups'
]) WITH ORDINALITY AS t(label, position);

-- Random Choice Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Yes/No Decisions',
    'Make quick yes/no decisions',
    get_category_id('Random Choice'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Yes!',
  'No!',
  'Maybe...',
  'Ask Again',
  'Definitely Yes',
  'Definitely No',
  'Try Later',
  'Up to You'
]) WITH ORDINALITY AS t(label, position);

-- Names & People Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Team Generator',
    'Create random teams',
    get_category_id('Names & People'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Team Red',
  'Team Blue',
  'Team Green',
  'Team Yellow',
  'Team Purple',
  'Team Orange'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Chore Assignments',
    'Assign household chores',
    get_category_id('Names & People'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Dishes',
  'Vacuuming',
  'Laundry',
  'Bathroom',
  'Dusting',
  'Trash',
  'Kitchen',
  'Windows'
]) WITH ORDINALITY AS t(label, position);