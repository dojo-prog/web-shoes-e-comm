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
    .min(1, { message: "Slug is required" })
    .max(160, { message: "Slug cannot exceed 160 characters" })
    .transform((val) =>
      val
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, ""),
    ),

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
});
