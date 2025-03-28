/*
  # Add pre-made wheels and categories

  1. Changes
    - Insert default categories
    - Insert pre-made wheels with labels
    - Add sample wheels for each category

  2. Categories Added
    - Fortune Telling
    - Gifts
    - Apps
    - Music
    - Food
    - Party
    - Crafts
    - Sports
    - Games
    - Life Hacks
    - Holidays
    - Travel
*/

-- Insert categories
INSERT INTO categories (name, description) VALUES
  ('Fortune Telling', 'Get answers to your yes/no questions'),
  ('Gifts', 'Find the perfect gift for any occasion'),
  ('Apps', 'Discover new apps and tools'),
  ('Music', 'Musical inspiration and practice tools'),
  ('Food', 'Food and drink related decisions'),
  ('Party', 'Party games and activities'),
  ('Crafts', 'Creative project ideas'),
  ('Sports', 'Sports and exercise activities'),
  ('Games', 'Gaming related choices'),
  ('Life Hacks', 'Productivity and life improvement'),
  ('Holidays', 'Holiday themed decisions'),
  ('Travel', 'Travel destinations and activities');

-- Function to get category ID by name
CREATE OR REPLACE FUNCTION get_category_id(category_name text)
RETURNS uuid
LANGUAGE sql
AS $$
  SELECT id FROM categories WHERE name = category_name;
$$;

-- Insert Wheel of Fortune
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Wheel of Fortune',
    'Answers yes or no questions randomly by spinning',
    get_category_id('Fortune Telling'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'It is certain',
  'It is decidedly so',
  'Without a doubt',
  'Yes definitely',
  'You may rely on it',
  'As I see it, yes',
  'Most likely',
  'Outlook good',
  'Yes',
  'Signs point to yes',
  'Reply hazy, try again',
  'Ask again later',
  'Better not tell you now',
  'Cannot predict now',
  'Concentrate and ask again',
  'Don''t count on it',
  'My reply is no',
  'My sources say no',
  'Outlook not so good',
  'Very doubtful'
]) WITH ORDINALITY AS t(label, position);

-- Insert Christmas Gift Wheel
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'What to gift for a Christmas present?',
    'Gift ideas for Christmas',
    get_category_id('Gifts'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Chocolates',
  'Tea Mug',
  'Candy',
  'Phone Case',
  'Cookies',
  'Bracelet',
  'Cupcakes',
  'Keychain',
  'Brownie',
  'Pendant'
]) WITH ORDINALITY AS t(label, position);

-- Insert Social Media Apps Wheel
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Social Media Apps',
    'Popular social media applications',
    get_category_id('Apps'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'Instagram',
  'Snapchat',
  'WhatsApp',
  'Pinterest',
  'TikTok'
]) WITH ORDINALITY AS t(label, position);

-- Insert Musical Keys Wheel
WITH wheel AS (
  INSERT INTO wheels (title, description, category_id, is_public)
  VALUES (
    'Musical Keys',
    'Select a musical key for composition or practice',
    get_category_id('Music'),
    true
  )
  RETURNING id
)
INSERT INTO wheel_labels (wheel_id, text, position)
SELECT wheel.id, label, position
FROM wheel,
UNNEST(ARRAY[
  'C Major',
  'C# Major',
  'D Major',
  'D# Major',
  'E Major',
  'F Major',
  'F# Major',
  'G Major',
  'G# Major',
  'A Major',
  'A# Major',
  'B Major',
  'C Minor',
  'C# Minor',
  'D Minor',
  'D# Minor',
  'E Minor',
  'F Minor',
  'F# Minor',
  'G Minor',
  'G# Minor',
  'A Minor',
  'A# Minor',
  'B Minor'
]) WITH ORDINALITY AS t(label, position);