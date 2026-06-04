import { z } from "zod";
import {
  CategoryInputSchema,
  CategorySchema,
} from "../schemas/category.validator";

export type Category = z.infer<typeof CategorySchema>;

export type CategoryInput = z.infer<typeof CategoryInputSchema>;
