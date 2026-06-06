import { BrandInputSchema } from "@web-shoes-e-comm/shared";
import { z } from "zod";
import { MulterFileSchema } from "./multer";

export const ExtendedBrandInputSchema = BrandInputSchema.extend({
  logo: MulterFileSchema.optional().nullable(),
});

export type BrandInput = z.infer<typeof ExtendedBrandInputSchema>;
