import { z } from "zod";
import { capitalize } from "../utils/capitalize";

export const BrandSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  logo_url: z.string().nullable(),
  logo_path: z.string().nullable(),
  created_at: z.string(),
});

export const BrandInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Brand name is required" })
    .max(30, { message: "Brand name cannot exceed 30 characters" })
    .transform(capitalize),

  logo_url: z.string().url({ message: "Invalid image URL" }).nullable(),

  logo_path: z.string().nullable(),
});
