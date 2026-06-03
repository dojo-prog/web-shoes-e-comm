import { z } from "zod";
import { capitalize } from "../utils/capitalize";

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Category name is required" })
    .max(100, { message: "Category name cannot exceed 100 characters" })
    .transform(capitalize),

  slug: z
    .string()
    .trim()
    .min(1, { message: "Category slug is required" })
    .max(100, { message: "Category slug cannot exceed 100 characters" }),
});
