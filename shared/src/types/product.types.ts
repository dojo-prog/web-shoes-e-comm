import { z } from "zod";
import {
  addProductVariantSchema,
  productSchema,
  updateStockQuantitySchema,
} from "../schemas/product.validator";

export type Gender = "men" | "women" | "unisex";
export type ProductStatus = "active" | "inactive";

export interface Product {
  id: string;
  brand_id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  gender: Gender;
  status: ProductStatus;
  thumbnail_url: string | null;
  thumbnail_path: string | null;
  search_vector: string | null;
  featured: boolean;
  updated_at: string;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  image_path: string;
  is_primary: boolean;
  created_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string;
  color: string;
  stock_quantity: number;
  created_at: string;
}

export interface AddProductImagePayload {
  product_id: string;
}

export interface UpdateProductImagePayload {
  id: string;
  product_id: string;
  image_url: string;
  image_path: string;
  is_primary?: boolean;
}

export type ProductInputs = z.infer<typeof productSchema>;

export type AddProductVariantInputs = z.infer<typeof addProductVariantSchema>;

export type UpdateQuantityInputs = z.infer<typeof updateStockQuantitySchema>;
