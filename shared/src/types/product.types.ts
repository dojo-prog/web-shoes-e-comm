import { z } from "zod";
import {
  AddProductVariantSchema,
  ProductFiltersSchema,
  ProductImageSchema,
  ProductInputSchema,
  ProductSchema,
  ProductVariantSchema,
  UpdateStockQuantitySchema,
} from "../schemas/product.validator";

export type Gender = "men" | "women" | "unisex";
export type ProductStatus = "active" | "inactive";

export type Product = z.infer<typeof ProductSchema>;
export type ProductImage = z.infer<typeof ProductImageSchema>;
export type ProductVariant = z.infer<typeof ProductVariantSchema>;

export type ProductInputs = z.infer<typeof ProductInputSchema>;
export type AddProductVariantInputs = z.infer<typeof AddProductVariantSchema>;
export type UpdateQuantityInputs = z.infer<typeof UpdateStockQuantitySchema>;

export interface AddProductImagePayload {
  product_id: string;
}

export interface UpdateProductImagePayload {
  id: string;
  product_id: string;
  image_url: string;
  image_path: string;
  is_primary?: boolean;
}

export type ProductFilters = z.infer<typeof ProductFiltersSchema>;
