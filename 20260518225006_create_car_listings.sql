/*
  # Car Listings Schema

  1. New Tables
    - `car_listings`
      - `id` (uuid, primary key)
      - `registration` (text) - vehicle registration number
      - `dvla_data` (jsonb) - cached DVLA vehicle data
      - `seller_id` (uuid) - seller's unique identifier (session-based)
      - `seller_name` (text) - seller's name
      - `seller_email` (text) - seller's contact email
      - `seller_phone` (text) - seller's phone number
      - `price` (integer) - asking price in pounds
      - `mileage` (integer) - vehicle mileage
      - `description` (text) - seller's description
      - `condition` (text) - vehicle condition (excellent, good, fair, needs_work)
      - `images` (text[]) - array of image URLs
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `is_active` (boolean) - listing active status

  2. Security
    - Enable RLS on `car_listings` table
    - Public read access for active listings
    - Public insert allowed for new listings
    - Users can only update/delete their own listings via seller_id
*/

CREATE TABLE IF NOT EXISTS car_listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration text NOT NULL,
  dvla_data jsonb,
  seller_id text NOT NULL,
  seller_name text NOT NULL,
  seller_email text NOT NULL,
  seller_phone text NOT NULL,
  price integer NOT NULL,
  mileage integer NOT NULL,
  description text,
  condition text NOT NULL DEFAULT 'good',
  images text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

ALTER TABLE car_listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active listings"
  ON car_listings
  FOR SELECT
  USING (is_active = true);

CREATE POLICY "Anyone can create listings"
  ON car_listings
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Sellers can update own listings"
  ON car_listings
  FOR UPDATE
  USING (seller_id = current_setting('app.seller_id', true))
  WITH CHECK (seller_id = current_setting('app.seller_id', true));

CREATE POLICY "Sellers can delete own listings"
  ON car_listings
  FOR DELETE
  USING (seller_id = current_setting('app.seller_id', true));
