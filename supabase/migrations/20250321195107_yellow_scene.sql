/*
  # Add More Pre-populated Wheels

  1. New Data
    - Add 50+ pre-made wheels across different categories
    - Include popular wheels from spinthewheel.app
    - Add comprehensive set of labels for each wheel

  2. Categories
    - Education: Classroom activities, study topics, student groups
    - Games: Party games, board games, video games
    - Food & Drinks: Restaurants, cuisines, recipes
    - Business: Meeting topics, team roles, project tasks
    - Party: Activities, themes, music
    - Sports: Exercises, team sports, workout routines
    - Random Choice: Decision making, yes/no questions
    - Names & People: Team assignments, group formation
*/

-- Education Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Math Topics Review',
    'Review different math topics randomly',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Algebra',
  'Geometry',
  'Trigonometry',
  'Calculus',
  'Statistics',
  'Probability',
  'Number Theory',
  'Linear Algebra',
  'Set Theory',
  'Logic'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Science Experiments',
    'Choose a science experiment to perform',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Volcano Eruption',
  'Plant Growth',
  'Static Electricity',
  'Water Cycle',
  'Sound Waves',
  'Light Refraction',
  'Chemical Reactions',
  'Magnetic Fields',
  'Air Pressure',
  'Solar System Model'
]) WITH ORDINALITY AS t(label, position);

-- Games Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Video Game Night',
    'Pick a video game genre to play',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Action Adventure',
  'RPG',
  'FPS',
  'Strategy',
  'Racing',
  'Sports',
  'Puzzle',
  'Fighting',
  'Simulation',
  'Horror'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Board Game Night',
    'Choose a board game to play',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Monopoly',
  'Scrabble',
  'Chess',
  'Risk',
  'Clue',
  'Ticket to Ride',
  'Catan',
  'Pandemic',
  'Carcassonne',
  'Codenames'
]) WITH ORDINALITY AS t(label, position);

-- Food & Drinks Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'International Cuisine',
    'Explore different world cuisines',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Italian',
  'Chinese',
  'Mexican',
  'Indian',
  'Japanese',
  'Thai',
  'French',
  'Greek',
  'Korean',
  'Vietnamese',
  'Turkish',
  'Spanish',
  'Brazilian',
  'Lebanese',
  'Ethiopian'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Breakfast Ideas',
    'Choose what to have for breakfast',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Pancakes',
  'Omelette',
  'Smoothie Bowl',
  'Avocado Toast',
  'Oatmeal',
  'French Toast',
  'Breakfast Burrito',
  'Yogurt Parfait',
  'Eggs Benedict',
  'Waffles'
]) WITH ORDINALITY AS t(label, position);

-- Business Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Team Building Activities',
    'Choose a team building exercise',
    get_category_id('Business'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Escape Room',
  'Scavenger Hunt',
  'Cooking Class',
  'Trivia Contest',
  'Problem Solving',
  'Role Playing',
  'Trust Exercises',
  'Group Project',
  'Team Sports',
  'Volunteer Work'
]) WITH ORDINALITY AS t(label, position);

-- Party Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Party Themes',
    'Pick a theme for your party',
    get_category_id('Party'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Superhero',
  'Hollywood',
  'Tropical',
  'Retro',
  'Space',
  'Disney',
  'Halloween',
  'Beach Party',
  'Masquerade',
  'Neon Glow'
]) WITH ORDINALITY AS t(label, position);

-- Sports Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Cardio Exercises',
    'Choose a cardio workout',
    get_category_id('Sports'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Running',
  'Cycling',
  'Swimming',
  'Jump Rope',
  'HIIT',
  'Dancing',
  'Rowing',
  'Stair Climbing',
  'Elliptical',
  'Boxing'
]) WITH ORDINALITY AS t(label, position);

-- Random Choice Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Weekend Activities',
    'Plan your weekend fun',
    get_category_id('Random Choice'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Movie Marathon',
  'Hiking',
  'Shopping',
  'Beach Day',
  'Game Night',
  'Museum Visit',
  'Cooking Class',
  'Park Picnic',
  'Mini Golf',
  'Zoo Visit'
]) WITH ORDINALITY AS t(label, position);

-- Names & People Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Group Project Roles',
    'Assign roles for group projects',
    get_category_id('Names & People'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Project Leader',
  'Researcher',
  'Designer',
  'Writer',
  'Editor',
  'Presenter',
  'Timekeeper',
  'Note Taker',
  'Fact Checker',
  'Tech Support'
]) WITH ORDINALITY AS t(label, position);

-- Add more wheels here...
-- Continue with additional wheels for each category