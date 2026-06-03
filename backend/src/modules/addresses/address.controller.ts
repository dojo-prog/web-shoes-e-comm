import { Controller } from "../../types/handlers";
import * as addressService from "./address.service";

export const getAllUserAddress: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const addresses = await addressService.getAllUserAddress(user!.id);

    res.status(200).json({ success: true, addresses });
  } catch (error) {
    next(error);
  }
};

export const getAddressById: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const addressId = req.params.addressId as string;

    const address = await addressService.getAddressById(user!.id, addressId);

    res.status(200).json({ success: true, address });
  } catch (error) {
    next(error);
  }
};

export const addAddress: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const newAddress = await addressService.addAddress(user!.id, req.body);

    res
      .status(201)
      .json({ success: true, message: "Address added", newAddress });
  } catch (error) {
    next(error);
  }
};

export const updateAddress: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const addressId = req.params.addressId as string;

    const updatedAddress = await addressService.updateAddress(
      user!.id,
      addressId,
      req.body,
    );

    res
      .status(200)
      .json({ success: true, message: "Address updated", updatedAddress });
  } catch (error) {
    next(error);
  }
};

export const setAsDefault: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const addressId = req.params.addressId as string;

    const updatedAddress = await addressService.setAsDefault(
      user!.id,
      addressId,
    );

    res.status(200).json({
      success: true,
      message: "Address set to default",
      updatedAddress,
    });
  } catch (error) {
    next(error);
  }
};

export const removeAddress: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const addressId = req.params.addressId as string;

    const removedAddress = await addressService.removeAddress(
      user!.id,
      addressId,
    );

    res
      .status(200)
      .json({ success: true, message: "Address removed", removedAddress });
  } catch (error) {
    next(error);
  }
};
