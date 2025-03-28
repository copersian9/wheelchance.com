/*
  # Update branding and content

  1. Changes
    - Add website_settings table for global configuration
    - Add branding column to store site-wide branding settings
    - Add default branding settings for wheelchance.com
*/

-- Create website settings table
CREATE TABLE IF NOT EXISTS website_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branding jsonb NOT NULL DEFAULT '{
    "siteName": "WheelChance",
    "domain": "wheelchance.com",
    "description": "Create and share interactive spinning wheels for random selections, team building, and decision making.",
    "logo": {
      "text": "WheelChance",
      "icon": "wheel"
    },
    "theme": {
      "primary": "#3b82f6",
      "secondary": "#1d4ed8"
    }
  }'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to website settings
CREATE POLICY "Website settings are publicly readable"
  ON website_settings
  FOR SELECT
  TO public
  USING (true);

-- Insert default settings
INSERT INTO website_settings (id) VALUES (gen_random_uuid());