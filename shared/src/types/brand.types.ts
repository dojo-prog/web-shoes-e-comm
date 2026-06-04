import { z } from "zod";
import { BrandInputSchema, BrandSchema } from "../schemas/brand.validator";

export type Brand = z.infer<typeof BrandSchema>;

export type BrandInput = z.infer<typeof BrandInputSchema>;
