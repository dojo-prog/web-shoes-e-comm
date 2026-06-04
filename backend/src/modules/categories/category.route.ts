import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from "./category.controller";
import validate from "../../middlewares/validation.middleware";
import { CategoryInputSchema } from "@web-shoes-e-comm/shared";

const router = express.Router();

router.get("/", getAllCategories);
router.post(
  "/admin",
  protectRoute,
  adminRoute,
  validate(CategoryInputSchema),
  createCategory,
);
router.put(
  "/admin/:categoryId",
  protectRoute,
  adminRoute,
  validate(CategoryInputSchema),
  updateCategory,
);
router.delete("/admin/:categoryId", protectRoute, adminRoute, deleteCategory);
router.get("/:categoryId/:categorySlug", getCategoryById);

export default router;
