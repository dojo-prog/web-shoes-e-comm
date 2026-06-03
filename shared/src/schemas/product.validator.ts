import { z } from "zod";
import { capitalize } from "../utils/capitalize";

export const productSchema = z.object({
  brand_id: z.string().uuid({ message: "Invalid brand ID" }),

  category_id: z.string().uuid({ message: "Invalid category ID" }),

  name: z
    .string()
    .trim()
    .min(1, { message: "Product name is required" })
    .max(150, { message: "Product name cannot exceed 150 characters" })
    .transform(capitalize),

  slug: z
    .string()
    .trim()
    .max(160, { message: "Slug cannot exceed 160 characters" })
    .optional(),

  description: z.string().trim().min(1, { message: "Description is required" }),

  price: z
    .number({ message: "Price must be a number" })
    .positive({ message: "Price must be greater than 0" }),

  gender: z.enum(["men", "women", "unisex"]).default("unisex"),

  status: z.enum(["active", "inactive"]).default("active"),

  thumbnail_url: z
    .string()
    .url({ message: "Invalid thumbnail URL" })
    .optional(),

  thumbnail_path: z.string().optional(),

  featured: z.boolean().optional(),
});

export const addProductVariantSchema = z.object({
  product_id: z.string().uuid({ message: "Invalid product ID" }),

  size: z
    .string()
    .min(1, { message: "Size is required" })
    .max(10, { message: "Size text is too long" }),

  color: z
    .string()
    .min(1, { message: "Color is required" })
    .max(50, { message: "Color text is too long" }),

  stock_quantity: z.coerce
    .number()
    .int({ message: "Stock must be a whole number" })
    .min(0, { message: "Stock quantity cannot be negative" })
    .max(999999, { message: "Stock level too high" }),
});

export const updateStockQuantitySchema = z.object({
  stock_quantity: z.coerce
    .number()
    .int({ message: "Stock must be a whole number" })
    .min(0, { message: "Stock quantity cannot be negative" })
    .max(999999, { message: "Stock level too high" }),
});
