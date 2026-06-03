export interface BaseWishListItem {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
}

export interface FullWishlistItem {
  item_id: string;

  product_id: string;
  product_name: string;
  product_slug: string;
  product_description: string;
  product_price: number;
  product_gender: string;
  product_thumbnail_url: string;

  brand_id: string;
  brand_name: string;
  brand_logo_url: string;

  category_id: string;
  category_name: string;
}

export interface AddToWishlistInputs {
  product_id: string;
}
