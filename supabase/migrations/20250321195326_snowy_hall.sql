/*
  # Add More Pre-populated Wheels

  1. New Data
    - Add 5 more wheels for each category
    - Include popular and useful wheel templates
    - Add comprehensive labels for each wheel

  2. Categories
    - Education: Study topics, classroom activities
    - Games: Party games, video games
    - Food & Drinks: Meal planning, recipes
    - Business: Team activities, meetings
    - Party: Entertainment, activities
    - Sports: Workouts, team sports
    - Random Choice: Daily decisions
    - Names & People: Group assignments
*/

-- Education Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Language Learning Topics',
    'Practice different language skills',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Vocabulary',
  'Grammar',
  'Reading',
  'Writing',
  'Speaking',
  'Listening',
  'Pronunciation',
  'Idioms',
  'Conversation',
  'Culture'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'History Topics',
    'Review different historical periods',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Ancient Civilizations',
  'Middle Ages',
  'Renaissance',
  'Industrial Revolution',
  'World War I',
  'World War II',
  'Cold War',
  'Modern History',
  'Local History',
  'Cultural History'
]) WITH ORDINALITY AS t(label, position);

-- Games Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Party Mini Games',
    'Quick and fun party games',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Musical Chairs',
  'Simon Says',
  'Hot Potato',
  'Freeze Dance',
  'Limbo',
  'Balloon Pop',
  'Scavenger Hunt',
  'Charades',
  'Pictionary',
  'Twenty Questions'
]) WITH ORDINALITY AS t(label, position);

-- Food & Drinks Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Healthy Snacks',
    'Choose a healthy snack option',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Apple & Peanut Butter',
  'Greek Yogurt',
  'Trail Mix',
  'Carrot Sticks',
  'Hummus & Pita',
  'Almonds',
  'Banana',
  'Hard-boiled Egg',
  'Protein Bar',
  'Smoothie'
]) WITH ORDINALITY AS t(label, position);

-- Business Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Meeting Ice Breakers',
    'Start meetings with fun activities',
    get_category_id('Business'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Two Truths One Lie',
  'Fun Fact Share',
  'Desert Island Items',
  'Childhood Dream Job',
  'Favorite Movie',
  'Recent Adventure',
  'Hidden Talent',
  'Best Vacation',
  'Spirit Animal',
  'Bucket List Item'
]) WITH ORDINALITY AS t(label, position);

-- Party Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Party Music Genres',
    'Pick the next music genre',
    get_category_id('Party'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Pop Hits',
  'Hip Hop',
  'Dance',
  'Rock Classics',
  'Latin',
  'R&B',
  'Country',
  '80s Hits',
  '90s Throwbacks',
  'Electronic'
]) WITH ORDINALITY AS t(label, position);

-- Sports Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Strength Training',
    'Choose your strength exercise',
    get_category_id('Sports'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Deadlifts',
  'Bench Press',
  'Squats',
  'Pull-ups',
  'Shoulder Press',
  'Rows',
  'Lunges',
  'Planks',
  'Push-ups',
  'Core Work'
]) WITH ORDINALITY AS t(label, position);

-- Random Choice Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Self Care Activities',
    'Choose a self-care activity',
    get_category_id('Random Choice'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Meditation',
  'Bubble Bath',
  'Nature Walk',
  'Journal Writing',
  'Face Mask',
  'Reading',
  'Yoga',
  'Nap Time',
  'Creative Art',
  'Music & Relax'
]) WITH ORDINALITY AS t(label, position);

-- Names & People Wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Family Chores',
    'Assign weekly family chores',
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
  'Laundry',
  'Vacuuming',
  'Dusting',
  'Bathroom Clean',
  'Kitchen Clean',
  'Trash & Recycle',
  'Pet Care',
  'Yard Work',
  'Grocery Shopping'
]) WITH ORDINALITY AS t(label, position);