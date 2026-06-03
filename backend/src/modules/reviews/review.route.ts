import express from "express";
import { protectRoute } from "../../middlewares/auth.middleware";
import {
  createProductReview,
  deleteProductReview,
  getProductReviews,
  getUserProductReviews,
} from "./review.controller";

const router = express.Router();

router.get("/product", protectRoute, getUserProductReviews);
router.post("/product/:productId", protectRoute, createProductReview);
router.get("/product/:productId/:productSlug", getProductReviews);
router.delete("/:reviewId", protectRoute, deleteProductReview);

export default router;
