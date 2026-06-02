import {
  AddCartItemInputs,
  UpdateQuantityInputs,
} from "@web-shoes-e-comm/shared";

export const findAll = async () => {};
export const findById = async () => {};
export const addItem = async (userId: string, payload: AddCartItemInputs) => {};
export const updateQuantity = async (
  userId: string,
  itemId: string,
  payload: UpdateQuantityInputs,
) => {};
export const removeItem = async (userId: string, itemId: string) => {};
export const clear = async (userId: string) => {};
