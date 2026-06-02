import {
  AddCartItemInputs,
  FullCartItem,
  UpdateItemQuantityInputs,
} from "@web-shoes-e-comm/shared";
import * as cartModel from "./cart.model";
import AppError from "../../utils/AppError";

export const getUserCartItems = async (
  userId: string,
): Promise<FullCartItem[]> => {
  return await cartModel.findAll(userId);
};

export const getCartItemById = async (
  userId: string,
  itemId: string,
): Promise<FullCartItem> => {
  const cartItem = await cartModel.findById(userId, itemId);

  if (!cartItem) {
    throw new AppError("Cart item not found", 404);
  }

  return cartItem;
};

export const addItem = async (
  userId: string,
  inputs: AddCartItemInputs,
): Promise<FullCartItem> => {
  return await cartModel.addItem(userId, inputs);
};

export const updateItemQuantity = async (
  userId: string,
  itemId: string,
  inputs: UpdateItemQuantityInputs,
): Promise<FullCartItem> => {
  const updatedItem = await cartModel.updateQuantity(userId, itemId, inputs);

  if (!updatedItem) {
    throw new AppError("Cart item not found", 404);
  }

  return updatedItem;
};

export const removeItem = async (
  userId: string,
  itemId: string,
): Promise<FullCartItem> => {
  const removedItem = await cartModel.removeItem(userId, itemId);

  if (!removeItem) {
    throw new AppError("Cart item not found", 404);
  }

  return removedItem;
};

export const clearCart = async (userId: string): Promise<void> => {
  const cartItems = await cartModel.findAll(userId);

  if (cartItems.length === 0) {
    throw new AppError("Cart already clear", 400);
  }

  await cartModel.clear(userId);
};
