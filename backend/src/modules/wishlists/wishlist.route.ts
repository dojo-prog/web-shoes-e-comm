import express from "express";
import { protectRoute } from "../../middlewares/auth.middleware";
import {
  addToWishlist,
  clearWishlist,
  getItemById,
  getUserWishlist,
  removeFromWishlist,
} from "./wishlist.controller";

const router = express.Router();

router.use(protectRoute);

router.get("/", getUserWishlist);
router.post("/", addToWishlist);
router.delete("/clear", clearWishlist);
router.delete("/:itemId", getItemById);
router.delete("/:itemId", removeFromWishlist);

export default router;
