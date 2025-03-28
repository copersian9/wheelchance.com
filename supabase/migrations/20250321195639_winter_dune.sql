/*
  # Add SEO Optimized Content

  1. Changes
    - Update category descriptions with SEO keywords
    - Add more SEO-optimized wheels with targeted keywords
    - Enhance existing wheel descriptions
*/

-- Update category descriptions with SEO keywords
UPDATE categories SET description = 'Free educational spin wheels and random pickers for teachers and students. Interactive classroom tools for engagement and learning.' WHERE name = 'Education';
UPDATE categories SET description = 'Fun game wheels and random selectors for entertainment. Interactive spinning wheels for parties and social activities.' WHERE name = 'Games';
UPDATE categories SET description = 'Food and drink decision wheels. Restaurant pickers and meal planners with customizable options.' WHERE name = 'Food & Drinks';
UPDATE categories SET description = 'Professional spin wheels for business and team activities. Meeting tools and decision makers.' WHERE name = 'Business';
UPDATE categories SET description = 'Party game wheels and random selectors for events. Interactive prize wheels and raffle spinners.' WHERE name = 'Party';
UPDATE categories SET description = 'Sports and exercise wheel spinners. Workout generators and team selection tools.' WHERE name = 'Sports';
UPDATE categories SET description = 'Random choice wheels for quick decisions. Free online decision maker tools.' WHERE name = 'Random Choice';
UPDATE categories SET description = 'Name picker wheels and team generators. Random selection tools for groups.' WHERE name = 'Names & People';

-- Add SEO-optimized wheels
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Ultimate Random Name Picker',
    'Free online random name picker wheel for teachers and group leaders. Perfect for fair student selection and team building activities.',
    get_category_id('Names & People'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Student 1',
  'Student 2',
  'Student 3',
  'Student 4',
  'Student 5',
  'Student 6',
  'Student 7',
  'Student 8',
  'Student 9',
  'Student 10'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Interactive Prize Wheel Spinner',
    'Customizable prize wheel spinner for events and promotions. Perfect for raffles, giveaways, and customer engagement.',
    get_category_id('Party'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Grand Prize',
  'Second Prize',
  'Third Prize',
  'Mystery Gift',
  'Free Spin',
  'Bonus Prize',
  'Special Award',
  'Lucky Draw',
  'Surprise Gift',
  'Extra Chance'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Smart Decision Maker Wheel',
    'Free online decision maker wheel for quick and random choices. Perfect for making unbiased decisions.',
    get_category_id('Random Choice'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Definitely Yes',
  'Maybe Yes',
  'Think About It',
  'Ask Again',
  'Not Sure',
  'Maybe No',
  'Definitely No',
  'Try Later'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Team Building Activity Selector',
    'Interactive wheel spinner for team building and group activities. Perfect for corporate events and workshops.',
    get_category_id('Business'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Group Challenge',
  'Problem Solving',
  'Creative Task',
  'Team Game',
  'Discussion Topic',
  'Role Play',
  'Skill Share',
  'Mini Project',
  'Team Quiz',
  'Collaboration Exercise'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Classroom Activity Wheel',
    'Free spin wheel for classroom activities and student engagement. Perfect for teachers and educational settings.',
    get_category_id('Education'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Group Discussion',
  'Quick Quiz',
  'Writing Exercise',
  'Math Game',
  'Science Activity',
  'Reading Time',
  'Art Project',
  'Show and Tell',
  'Brain Break',
  'Learning Game'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Party Game Selector Wheel',
    'Interactive wheel spinner for party games and activities. Perfect for events and celebrations.',
    get_category_id('Games'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Truth or Dare',
  'Charades',
  'Pictionary',
  'Trivia Time',
  'Word Association',
  'Memory Game',
  'Acting Challenge',
  'Music Game',
  'Dance Contest',
  'Team Challenge'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Workout Exercise Picker',
    'Random exercise selector wheel for varied workouts. Perfect for fitness and training routines.',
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
  'Burpees',
  'Planks',
  'Jump Rope',
  'Mountain Climbers',
  'Lunges',
  'Sit-ups',
  'High Knees',
  'Jumping Jacks'
]) WITH ORDINALITY AS t(label, position);

WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Restaurant Cuisine Picker',
    'Random restaurant and cuisine selector wheel. Perfect for deciding where to eat.',
    get_category_id('Food & Drinks'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Italian Food',
  'Chinese Cuisine',
  'Mexican Dishes',
  'Indian Curry',
  'Japanese Sushi',
  'Thai Spices',
  'American Classics',
  'Mediterranean',
  'Korean BBQ',
  'French Bistro'
]) WITH ORDINALITY AS t(label, position);