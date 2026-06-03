import { z } from "zod";
import { ProductStatus } from "./product.types";
import {
  addItemSchema,
  updateItemQuantitySchema,
} from "../schemas/cart.validator";

export interface BaseCartItem {
  id: string;
  user_id: string;
  product_variant_id: string;
  quantity: number;
  created_at: string;
}

export interface FullCartItem {
  item_id: string;
  quantity: number;

  variant_id: string;
  size: string;
  color: string;
  stock_quantity: number;

  product_id: string;
  product_name: string;
  product_slug: string;
  price: number;
  thumbnail_url: string | null;
  status: ProductStatus;

  brand_id: string;
  brand_name: string;

  category_id: string;
  category_name: string;
}

export type AddCartItemInputs = z.infer<typeof addItemSchema>;

export type UpdateItemQuantityInputs = z.infer<typeof updateItemQuantitySchema>;
