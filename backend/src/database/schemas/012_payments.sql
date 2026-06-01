CREATE TABLE payments (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES public.orders(id) ON DELETE CASCADE NOT NULL,

  provider text NOT NULL DEFAULT 'stripe',
  transaction_id text NOT NULL UNIQUE, 
  amount numeric(10,2) NOT NULL,
  status text NOT NULL, 

  paid_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
)