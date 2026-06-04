import { z } from "zod";
import {
  AddItemSchema,
  BaseCartItemSchema,
  FullCartItemSchema,
  UpdateItemQuantitySchema,
} from "../schemas/cart.validator";

export type BaseCartItem = z.infer<typeof BaseCartItemSchema>;

export type FullCartItem = z.infer<typeof FullCartItemSchema>;

export type AddCartItemInputs = z.infer<typeof AddItemSchema>;

export type UpdateItemQuantityInputs = z.infer<typeof UpdateItemQuantitySchema>;
