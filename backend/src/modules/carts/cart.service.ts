import {
  AddCartItemInputs,
  UpdateQuantityInputs,
} from "@web-shoes-e-comm/shared/dist";

export const getUserCartItems = async () => {};
export const addItem = async (userId: string, inputs: AddCartItemInputs) => {};
export const updateItemQuantity = async (
  userId: string,
  itemId: string,
  inputs: UpdateQuantityInputs,
) => {};
export const removeItem = async (userId: string, itemId: string) => {};
export const clearCart = async (userId: string) => {};
