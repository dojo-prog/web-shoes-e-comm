import { Controller } from "../../types/handlers";
import * as cartService from "./cart.service";

export const getUserCartItems: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const cartItems = await cartService.getUserCartItems(user!.id);

    res.status(200).json({ success: true, cartItems });
  } catch (error) {
    next(error);
  }
};

export const getCartItemById: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const itemId = req.params.itemId as string;

    const cartItem = await cartService.getCartItemById(user!.id, itemId);

    res.status(200).json({ success: true, cartItem });
  } catch (error) {
    next(error);
  }
};

export const addItem: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const newItem = await cartService.addItem(user!.id, req.body);

    res
      .status(201)
      .json({ success: true, message: "Item added to cart", newItem });
  } catch (error) {
    next(error);
  }
};

export const updateItemQuantity: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const itemId = req.params.itemId as string;

    const updatedItem = await cartService.updateItemQuantity(
      user!.id,
      itemId,
      req.body,
    );

    res
      .status(200)
      .json({ success: true, message: "Item quantity updated", updatedItem });
  } catch (error) {
    next(error);
  }
};

export const removeItem: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const itemId = req.params.itemdId as string;

    const removedItem = await cartService.removeItem(user!.id, itemId);

    res
      .status(200)
      .json({ success: true, message: "Item removed from cart", removedItem });
  } catch (error) {
    next(error);
  }
};

export const clearCart: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    await cartService.clearCart(user!.id);

    res.status(200).json({ success: true, message: "Cart cleard" });
  } catch (error) {
    next(error);
  }
};
