import { z } from "zod";
import { BrandInputSchema } from "../schemas/brand.validator";

export interface Brand {
  id: string;
  name: string;
  logo_url: string | null;
  logo_path: string | null;
  created_at: string;
}

export type BrandInput = z.infer<typeof BrandInputSchema>;
