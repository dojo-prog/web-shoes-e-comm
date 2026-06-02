CREATE TABLE products (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  brand_id uuid REFERENCES public.brands(id) NOT NULL, 
  category_id uuid REFERENCES public.categories(id) NOT NULL, 
  
  name text NOT NULL,
  slug text NOT NULL, 
  description text NOT NULL,
  price numeric(10,2) NOT NULL, 
  gender text NOT NULL DEFAULT 'unisex', --men, women, unisex
  status text NOT NULL DEFAULT 'active', --active, inactive
  thumbnail_url text,
  thumbnail_path text,
  search_vector tsvector,
  featured boolean NOT NULL DEFAULT false,

  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);