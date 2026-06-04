import { z } from "zod";
import { GenderSchema } from "./product.validator";

export const BaseWishlistItemSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  product_id: z.string().uuid(),
  created_at: z.string(),
});

export const FullWishlistItemSchema = z.object({
  item_id: z.string().uuid(),

  product_id: z.string().uuid(),
  product_name: z.string(),
  product_slug: z.string(),
  product_description: z.string(),
  product_price: z.coerce.number(),
  product_gender: GenderSchema,
  product_thumbnail_url: z.string().nullable(),

  brand_id: z.string().uuid(),
  brand_name: z.string(),
  brand_logo_url: z.string(),

  category_id: z.string().uuid(),
  category_name: z.string(),
});

export const AddToWishlistsInputSchema = z.object({
  product_id: z.string().uuid(),
});
