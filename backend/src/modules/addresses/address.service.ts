import {
  AddAddressInputs,
  Address,
  UpdateAddressInputs,
} from "@web-shoes-e-comm/shared";
import * as addressModel from "./address.model";
import AppError from "../../utils/AppError";

export const getAllUserAddress = async (userId: string): Promise<Address[]> => {
  return await addressModel.findAll(userId);
};

export const getAddressById = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  const address = await addressModel.findById(userId, addressId);

  if (!address) {
    throw new AppError("Address not found", 404);
  }

  return address;
};

export const addAddress = async (
  userId: string,
  inputs: AddAddressInputs,
): Promise<Address> => {
  const addresses = await addressModel.findAll(userId);

  if (addresses.length === 5) {
    throw new AppError("Maximum saved address reached (5 max)", 400);
  }

  return await addressModel.create(userId, inputs);
};

export const updateAddress = async (
  userId: string,
  addressId: string,
  modified: UpdateAddressInputs,
): Promise<Address> => {
  const address = await addressModel.findById(userId, addressId);

  if (!address) {
    throw new AppError("Address not found", 404);
  }

  let changes: Partial<UpdateAddressInputs> = {};

  const compareKeys = Object.keys(modified) as (keyof UpdateAddressInputs)[];

  compareKeys.forEach((k) => {
    if (address[k] !== modified[k]) {
      changes[k] = modified[k];
    }
  });

  if (Object.keys(changes).length === 0) {
    throw new AppError("No changes has been made", 400);
  }

  return await addressModel.updateById(userId, addressId, modified);
};

export const setAsDefault = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  return await addressModel.setDefault(userId, addressId);
};

export const removeAddress = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  const removedAddress = await addressModel.removeById(userId, addressId);

  if (!removedAddress) {
    throw new AppError("Address not found", 404);
  }

  return removedAddress;
};
