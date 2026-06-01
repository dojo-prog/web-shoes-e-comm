CREATE TABLE reviews (
	id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	user_id uuid REFERENCES public.users(id) NOT NULL,
	product_id uuid REFERENCES public.products(id) NOT NULL,
	
	rating int NOT NULL,
	comment text, 
	
	created_at timestamptz DEFAULT now(),
	
	CONSTRAINT rating_check
	CHECK (rating BETWEEN 1 AND 5),
	
	CONSTRAINT unique_review
	UNIQUE(user_id, product_id)
)