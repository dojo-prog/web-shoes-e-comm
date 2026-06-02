export interface CartItem {
  id: string;
  user_id: string;
  product_variant_id: string;
  quantity: number;
  created_at: string;
}

export interface AddCartItemInputs {
  product_variant_id: string;
  quantity: number;
}

export interface UpdateItemQuantityInputs {
  quantity: number;
}
