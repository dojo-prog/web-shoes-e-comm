import { z } from "zod";
import {
  BrandInputSchema,
  BrandSchema,
  CreateBrandInputSchema,
  UpdateBrandInputSchema,
} from "../schemas/brand.validator";

export type Brand = z.infer<typeof BrandSchema>;

export type BrandInput = z.infer<typeof BrandInputSchema>;

export type CreateBrandInput = z.infer<typeof CreateBrandInputSchema>;
export type UpdateBrandInput = z.infer<typeof UpdateBrandInputSchema>;
