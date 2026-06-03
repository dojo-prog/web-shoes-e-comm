import { AddToWishlistInputs } from "@web-shoes-e-comm/shared";

export const getUserWishlist = async (userId: string) => {};
export const getItemById = async (userId: string, itemId: string) => {};
export const addToWishlist = async (
  userId: string,
  payload: AddToWishlistInputs,
) => {};
export const removeFromWishlist = async (userId: string, itemId: string) => {};
export const clearWishlist = async (userId: string) => {};
