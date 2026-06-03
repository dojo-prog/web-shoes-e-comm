import {
  AddToWishlistInputs,
  FullWishlistItem,
} from "@web-shoes-e-comm/shared";
import * as wishlistModel from "./wishlist.model";
import AppError from "../../utils/AppError";

export const getUserWishlist = async (
  userId: string,
): Promise<FullWishlistItem[]> => {
  return await wishlistModel.findAll(userId);
};

export const getItemById = async (
  userId: string,
  itemId: string,
): Promise<FullWishlistItem> => {
  const item = await wishlistModel.findById(userId, itemId);

  if (!item) {
    throw new AppError("Wishlist item not found", 404);
  }

  return item;
};

export const addToWishlist = async (
  userId: string,
  payload: AddToWishlistInputs,
): Promise<FullWishlistItem> => {
  return await wishlistModel.create(userId, payload);
};

export const removeFromWishlist = async (
  userId: string,
  itemId: string,
): Promise<FullWishlistItem> => {
  const removedItem = await wishlistModel.removeById(userId, itemId);

  if (!removedItem) {
    throw new AppError("Wishlist item not found", 404);
  }

  return removedItem;
};

export const clearWishlist = async (userId: string): Promise<void> => {
  const items = await wishlistModel.findAll(userId);

  if (items.length === 0) {
    throw new AppError("Wishlist is already empty");
  }

  await wishlistModel.clear(userId);
};
