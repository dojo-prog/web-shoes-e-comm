CREATE TABLE cart_items (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  product_variant_id uuid REFERENCES public.product_variants(id) ON DELETE CASCADE NOT NULL, 
  
  quantity int NOT NULL DEFAULT 1,
  
  created_at timestamptz NOT NULL DEFAULT now() 
);