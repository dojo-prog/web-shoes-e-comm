import {
  AddAddressInputs,
  UpdateAddressInputs,
} from "@web-shoes-e-comm/shared";

export const getAllUserAddress = async (userId: string) => {};
export const getAddressById = async (userId: string, addressId: string) => {};
export const addAddress = async (
  userId: string,
  inputs: AddAddressInputs,
) => {};
export const updateAddress = async (
  userId: string,
  addressId: string,
  modified: UpdateAddressInputs,
) => {};
export const removeAddress = async (userId: string, addressId: string) => {};
