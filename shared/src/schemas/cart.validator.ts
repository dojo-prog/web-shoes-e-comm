import { z } from "zod";
import { ProductStatusSchema } from "./product.validator";

export const BaseCartItemSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  product_variant_id: z.string().uuid(),
  quantity: z.coerce.number().int().positive(),
  created_at: z.string(),
});

export const FullCartItemSchema = z.object({
  item_id: z.string().uuid(),
  quantity: z.coerce.number().int().positive(),

  variant_id: z.string().uuid(),
  size: z.string(),
  color: z.string(),
  stock_quantity: z.coerce.number().int().positive(),

  product_id: z.string().uuid(),
  product_name: z.string(),
  product_slug: z.string(),
  price: z.coerce.number(),
  thumbnail_url: z.string(),
  status: ProductStatusSchema,

  brand_id: z.string().uuid(),
  brand_name: z.string(),

  category_id: z.string().uuid(),
  category_name: z.string(),
});

export const AddItemSchema = z.object({
  product_variant_id: z
    .string()
    .uuid({ message: "Invalid product variant ID" }),

  quantity: z.coerce
    .number()
    .int({ message: "Quantity must be a whole number" })
    .positive({ message: "Quantity cannot be negative" }),
});

export const UpdateItemQuantitySchema = z.object({
  quantity: z.coerce
    .number()
    .int({ message: "Quantity must be a whole number" })
    .positive({ message: "Quantity cannot be negative" }),
});
