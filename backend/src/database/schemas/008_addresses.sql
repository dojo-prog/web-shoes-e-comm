CREATE TABLE addresses (
  id uuid PRIMARY KEY NOT NULL DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,

  receiver_name text NOT NULL,
  phone text NOT NULL,
  
  region text NOT NULL,
  province text NOT NULL,
  city text NOT NULL,
  barangay text NOT NULL,
  postal_code text NOT NULL,
  street_address text NOT NULL,
  is_default boolean NOT NULL DEFAULT false,

  updated_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);