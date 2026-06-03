CREATE TABLE orders (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) NOT NULL,

  shipping_address jsonb NOT NULL,

  subtotal_amount numeric(10,2) NOT NULL, 
  tax_amount numeric(10,2) NOT NULL,
  total_amount numeric(10, 2) NOT NULL,

	status text DEFAULT 'processing', -- processing, shipping, delivered, completed  
	payment_status text DEFAULT 'pending', -- pending, paid, failed, refunded

  stripe_session_id text,
  stripe_payment_intent_id text,
	
	placed_at timestamptz DEFAULT now(),
	delivered_at timestamptz,
	completed_at timestamptz,
	created_at timestamptz DEFAULT now()
);