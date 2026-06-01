CREATE TABLE categories (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE, 
  slug text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);