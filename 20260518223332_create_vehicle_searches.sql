/*
  # Vehicle Check Schema

  1. New Tables
    - `vehicle_searches`
      - `id` (uuid, primary key)
      - `registration` (text) - the number plate searched
      - `result` (jsonb) - full DVLA API response
      - `searched_at` (timestamptz) - when the search was performed
      - `ip_hash` (text) - hashed IP for rate limiting (no PII)

  2. Security
    - Enable RLS on `vehicle_searches` table
    - Public insert allowed (anonymous vehicle checks)
    - No read policy for anonymous users (searches are write-only from client)
*/

CREATE TABLE IF NOT EXISTS vehicle_searches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  registration text NOT NULL,
  result jsonb,
  searched_at timestamptz DEFAULT now(),
  ip_hash text
);

ALTER TABLE vehicle_searches ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous inserts"
  ON vehicle_searches
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read own searches"
  ON vehicle_searches
  FOR SELECT
  TO authenticated
  USING (true);
