import { z } from "zod";
import { capitalize } from "../utils/capitalize";

export const ProductStatusSchema = z.enum(["active", "inactive"]);

export const GenderSchema = z.enum(["men", "women", "unisex"]);

export const ProductSchema = z.object({
  id: z.string().uuid(),
  brand_id: z.string().uuid(),
  category_id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.coerce.number(),
  gender: GenderSchema,
  status: ProductStatusSchema,
  thumbnail_url: z.string().nullable(),
  thumbnail_path: z.string().nullable(),
  search_vector: z.string().nullable(),
  featured: z.boolean(),
  updated_at: z.string(),
  created_at: z.string(),
});

export const ProductImageSchema = z.object({
  id: z.string().uuid(),
  product_id: z.string().uuid(),
  image_url: z.string(),
  image_path: z.string(),
  is_primary: z.boolean(),
  created_at: z.string(),
});

export const ProductVariantSchema = z.object({
  id: z.string().uuid(),
  product_id: z.string().uuid(),
  size: z.string(),
  color: z.string(),
  stock_quantity: z.coerce.number().int(),
  created_at: z.string(),
});

export const ProductInputSchema = z.object({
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

export const AddProductVariantSchema = z.object({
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

export const UpdateStockQuantitySchema = z.object({
  stock_quantity: z.coerce
    .number()
    .int({ message: "Stock must be a whole number" })
    .min(0, { message: "Stock quantity cannot be negative" })
    .max(999999, { message: "Stock level too high" }),
});

export const ProductFiltersSchema = z.object({
  featured: z.boolean().optional(),
  status: ProductStatusSchema.optional(),
  gender: GenderSchema.optional(),
  brand_id: z.string().uuid().optional(),
  category_id: z.string().uuid().optional(),
});
