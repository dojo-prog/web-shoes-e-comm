import { z } from "zod";

export const addItemSchema = z.object({
  product_variant_id: z
    .string()
    .uuid({ message: "Invalid product variant ID" }),

  quantity: z.coerce
    .number()
    .int({ message: "Quantity must be a whole number" })
    .positive({ message: "Quantity cannot be negative" }),
});

export const updateItemQuantitySchema = z.object({
  quantity: z.coerce
    .number()
    .int({ message: "Quantity must be a whole number" })
    .positive({ message: "Quantity cannot be negative" }),
});
