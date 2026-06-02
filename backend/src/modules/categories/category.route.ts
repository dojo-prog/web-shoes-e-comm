import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
} from "./category.controller";

const router = express.Router();

router.get("/", getAllCategories);
router.post("/admin", protectRoute, adminRoute, createCategory);
router.put("/admin/:categoryId", protectRoute, adminRoute, updateCategory);
router.delete("/admin/:categoryId", protectRoute, adminRoute, deleteCategory);
router.get("/:categoryId/:categorySlug", getCategoryById);

export default router;
