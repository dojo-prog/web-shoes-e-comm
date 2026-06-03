import { Controller } from "../../types/handlers";
import * as wishlistService from "./wishlist.service";

export const getUserWishlist: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const wishlists = await wishlistService.getUserWishlist(user!.id);

    res.status(200).json({ success: true, wishlists });
  } catch (error) {
    next(error);
  }
};

export const getItemById: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const itemId = req.params.itemId as string;

    const wishlist = await wishlistService.getItemById(user!.id, itemId);

    res.status(200).json({ success: true, wishlist });
  } catch (error) {
    next(error);
  }
};

export const addToWishlist: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const newItem = await wishlistService.addToWishlist(user!.id, req.body);

    res
      .status(201)
      .json({ success: true, message: "Item added to wishlist", newItem });
  } catch (error) {
    next(error);
  }
};

export const removeFromWishlist: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const itemId = req.params.itemId as string;

    const removedItems = await wishlistService.removeFromWishlist(
      user!.id,
      itemId,
    );

    res
      .status(200)
      .json({ success: true, message: "Wishlist item removed", removedItems });
  } catch (error) {
    next(error);
  }
};

export const clearWishlist: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    await wishlistService.clearWishlist(user!.id);

    res.status(200).json({ success: true, message: "Wishlist cleared" });
  } catch (error) {
    next(error);
  }
};
