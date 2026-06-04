import { z } from "zod";
import {
  AddToWishlistsInputSchema,
  BaseWishlistItemSchema,
  FullWishlistItemSchema,
} from "../schemas/wishlist.validator";

export type BaseWishlistItem = z.infer<typeof BaseWishlistItemSchema>;
export type FullWishlistItem = z.infer<typeof FullWishlistItemSchema>;

export type AddToWishlistInputs = z.infer<typeof AddToWishlistsInputSchema>;
