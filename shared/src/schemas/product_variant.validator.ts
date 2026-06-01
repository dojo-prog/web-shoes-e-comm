import { z } from "zod";

export const productVariantSchema = z.object({
  product_id: z.string().uuid({ message: "Invalid product ID" }),

  size: z
    .string()
    .trim()
    .min(1, { message: "Size is required" })
    .max(20, { message: "Size cannot exceed 20 characters" }),

  color: z
    .string()
    .trim()
    .min(1, { message: "Color is required" })
    .max(30, { message: "Color cannot exceed 30 characters" }),

  stock_quantity: z
    .number({ message: "Stock quantity must be a number" })
    .int({ message: "Stock must be an integer" })
    .min(0, { message: "Stock cannot be negative" })
    .default(0),
});
