import express from "express";
import { protectRoute } from "../../middlewares/auth.middleware";
import {
  addItem,
  clearCart,
  getCartItemById,
  getUserCartItems,
  removeItem,
  updateItemQuantity,
} from "./cart.controller";
import validate from "../../middlewares/validation.middleware";
import {
  AddItemSchema,
  UpdateItemQuantitySchema,
} from "@web-shoes-e-comm/shared";

const router = express.Router();

router.use(protectRoute);

router.get("/", getUserCartItems);
router.post("/items", validate(AddItemSchema), addItem);
router.patch(
  '/items/:itemId"',
  validate(UpdateItemQuantitySchema),
  updateItemQuantity,
);
router.delete("/items/:itemId", removeItem);
router.delete("/clear", clearCart);
router.get("/:itemId", getCartItemById);

export default router;
