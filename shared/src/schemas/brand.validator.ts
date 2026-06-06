import { z } from "zod";
import { capitalize } from "../utils/capitalize";
import { MulterFileSchema } from "./multer.validator";

export const BrandSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  logo_url: z.string().nullable(),
  logo_path: z.string().nullable(),
  created_at: z.string(),
});

export const CreateBrandInputShape = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Brand name is required" })
    .max(30, { message: "Brand name cannot exceed 30 characters" })
    .transform(capitalize),

  logo: MulterFileSchema.optional(),
});

export const CreateBrandInputSchema = CreateBrandInputShape.transform(
  (data) => {
    const { logo, ...rest } = data;
    return rest;
  },
);

export const UpdateBrandInputSchema = CreateBrandInputShape.extend({
  logo_url: z.string().optional(),
  logo_path: z.string().optional(),
}).transform((data) => {
  const { logo, ...rest } = data;
  return rest;
});

export const BrandInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Brand name is required" })
    .max(30, { message: "Brand name cannot exceed 30 characters" })
    .transform(capitalize),

  logo_url: z.string().optional().nullable(),

  logo_path: z.string().optional().nullable(),
});
