CREATE TABLE product_variants (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,

  size text NOT NULL ,
  color text NOT NULL,  
  stock_quantity int NOT NULL DEFAULT 0,

  created_at timestamptz NOT NULL DEFAULT now()
);