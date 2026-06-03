export interface BaseReview {
  id: string;
  user_id?: string;
  product_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface FullReview extends BaseReview {
  product_name: string;
  product_price: string;
  product_gender: string;
  thumbnail_url: string | null;
  brand_id: string;
  brand_name: string;
  category_id: string;
  category_name: string;
}

export interface CreateProductReviewInputs {
  rating: number;
  comment: string | null;
}
