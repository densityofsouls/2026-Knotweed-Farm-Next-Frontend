/*
  # Create Admin Content Management System

  1. New Tables
    - `page_content`
      - `id` (uuid, primary key)
      - `page_key` (text, unique) - Identifier for the page (e.g., 'home', 'about', 'contact')
      - `title` (text) - Page title
      - `content` (jsonb) - Flexible content structure
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `admin_users`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Only authenticated admin users can read/write page_content
    - Only authenticated admin users can view admin_users table

  3. Initial Data
    - Insert default content for home, about, education, contact, footer pages
*/

CREATE TABLE IF NOT EXISTS page_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text UNIQUE NOT NULL,
  title text NOT NULL,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE page_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admin users can read page content"
  ON page_content
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admin users can insert page content"
  ON page_content
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admin users can update page content"
  ON page_content
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admin users can read admin list"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

INSERT INTO page_content (page_key, title, content) VALUES
  ('home', 'Home', '{
    "hero": {
      "title": "Premium Cannabis from the Catskills",
      "subtitle": "Locally grown, sustainably cultivated cannabis products",
      "cta": "Shop Now"
    },
    "featured": {
      "title": "Featured Products",
      "description": "Discover our hand-selected premium cannabis products"
    }
  }'::jsonb),
  ('about', 'About Us', '{
    "hero": {
      "title": "Knotweed Farm Cannabis",
      "subtitle": "Cultivating Excellence in the Catskills"
    },
    "story": {
      "title": "Our Story",
      "content": "Founded in the heart of New York''s Catskill Mountains, Knotweed Farm is dedicated to producing premium cannabis products using sustainable farming practices. Our commitment to quality and community drives everything we do."
    },
    "mission": {
      "title": "Our Mission",
      "content": "To provide the highest quality cannabis products while supporting our local community and protecting our environment through sustainable farming practices."
    }
  }'::jsonb),
  ('education', 'Education', '{
    "hero": {
      "title": "Cannabis Education",
      "subtitle": "Learn about cannabis, its benefits, and responsible use"
    },
    "sections": [
      {
        "title": "Understanding Cannabis",
        "content": "Cannabis contains various compounds called cannabinoids, with THC and CBD being the most well-known. Each strain and product offers unique effects and benefits."
      },
      {
        "title": "Responsible Use",
        "content": "Start low and go slow. Always purchase from licensed retailers and store products safely away from children and pets."
      },
      {
        "title": "Product Types",
        "content": "From flower to edibles, concentrates to topicals, cannabis products come in many forms. Choose the method that works best for your needs."
      }
    ]
  }'::jsonb),
  ('contact', 'Contact Us', '{
    "title": "Get In Touch",
    "address": {
      "street": "87 E Front Street",
      "city": "Hancock",
      "state": "NY",
      "zip": "13783"
    },
    "phone": "(607) 555-0123",
    "email": "info@knotweedfarm.com",
    "hours": {
      "monday": "10:00 AM - 8:00 PM",
      "tuesday": "10:00 AM - 8:00 PM",
      "wednesday": "10:00 AM - 8:00 PM",
      "thursday": "10:00 AM - 8:00 PM",
      "friday": "10:00 AM - 9:00 PM",
      "saturday": "10:00 AM - 9:00 PM",
      "sunday": "11:00 AM - 6:00 PM"
    }
  }'::jsonb),
  ('footer', 'Footer', '{
    "description": "Premium cannabis products from the heart of the Catskills. Locally grown, sustainably cultivated.",
    "social": {
      "facebook": "https://facebook.com/knotweedfarm",
      "instagram": "https://instagram.com/knotweedfarm",
      "twitter": "https://twitter.com/knotweedfarm"
    },
    "copyright": "© 2025 Knotweed Farm Cannabis. All rights reserved."
  }'::jsonb)
ON CONFLICT (page_key) DO NOTHING;

CREATE OR REPLACE FUNCTION update_page_content_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_page_content_timestamp
  BEFORE UPDATE ON page_content
  FOR EACH ROW
  EXECUTE FUNCTION update_page_content_timestamp();
