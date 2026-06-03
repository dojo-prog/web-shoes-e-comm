import { z } from "zod";
import { categorySchema } from "../schemas/category.validator";

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

// export interface CategoryInput {
//   name: string;
//   slug?: string;
// }

export type CategoryInput = z.infer<typeof categorySchema>;
