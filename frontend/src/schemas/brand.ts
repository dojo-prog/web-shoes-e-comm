import { BrandInputSchema } from "@web-shoes-e-comm/shared";
import { z } from "zod";

export const ExtendedBrandInputSchema = BrandInputSchema.extend({
  logo: z.file().optional().nullable(),
});

export type BrandInput = z.infer<typeof ExtendedBrandInputSchema>;
