CREATE TABLE order_items (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	order_id uuid REFERENCES public.orders(id) NOT NULL,
	product_variant_id uuid REFERENCES public.product_variants(id) NOT NULL,
	
	product_name text NOT NULL,
	product_price numeric(10,2) NOT NULL,
	
	selected_size text NOT NULL,
	selected_color text NOT NULL,
	
	quantity int NOT NULL,
	subtotal numeric(10,2) NOT NULL
)