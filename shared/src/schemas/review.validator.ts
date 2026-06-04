import { z } from "zod";
import { GenderSchema } from "./product.validator";

export const BaseReviewSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().optional(),
  product_id: z.string().uuid(),
  rating: z.coerce.number().int(),
  comment: z.string().nullable,
  created_at: z.string(),
});

export const FullReviewSchema = BaseReviewSchema.extend({
  product_name: z.string(),
  product_price: z.coerce.number(),
  product_gender: GenderSchema,
  thumbnail_url: z.string().nullable(),

  brand_id: z.string().uuid(),
  brand_name: z.string(),

  category_id: z.string().uuid(),
  category_name: z.string(),
});

export const CreateProductReviewInputSchema = z.object({
  rating: z.coerce
    .number()
    .int()
    .min(0, { message: "0 stars is the minimum rating" })
    .max(5, { message: "5 stars is the maximum rating" }),

  comment: z.string().optional(),
});
