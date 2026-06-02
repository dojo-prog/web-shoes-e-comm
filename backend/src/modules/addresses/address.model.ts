import {
  AddAddressInputs,
  UpdateAddressInputs,
} from "@web-shoes-e-comm/shared/dist";

export const findAll = async (userId: string) => {};
export const findById = async (userId: string, addressId: string) => {};
export const create = async (userId: string, payload: AddAddressInputs) => {};
export const updateById = async (
  userId: string,
  addressId: string,
  payload: UpdateAddressInputs,
) => {};
export const removeById = async (userId: string, addressId: string) => {};
