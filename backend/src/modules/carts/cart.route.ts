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

const router = express.Router();

router.use(protectRoute);

router.get("/", getUserCartItems);
router.post("/items", addItem);
router.patch('/items/:itemId"', updateItemQuantity);
router.delete("/items/:itemId", removeItem);
router.delete("/clear", clearCart);
router.get("/:itemId", getCartItemById);

export default router;
