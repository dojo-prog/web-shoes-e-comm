import { z } from "zod";

export const reviewSchema = z.object({
  user_id: z.string().uuid({ message: "Invalid user ID" }),

  product_id: z.string().uuid({ message: "Invalid product ID" }),

  rating: z
    .number({ message: "Rating must be a number" })
    .int({ message: "Rating must be an integer" })
    .min(1, { message: "Rating must be at least 1" })
    .max(5, { message: "Rating cannot be more than 5" }),

  comment: z
    .string()
    .trim()
    .max(1000, { message: "Comment too long" })
    .optional(),
});
