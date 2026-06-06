import { z } from "zod";
import { capitalize } from "../utils/capitalize";

export const CategorySchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  created_at: z.string(),
});

export const CategoryInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Category name is required" })
    .max(100, { message: "Category name cannot exceed 100 characters" })
    .transform(capitalize),
});
