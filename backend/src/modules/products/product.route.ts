import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  addProductImages,
  addProductVariant,
  countProducts,
  createProduct,
  deleteProduct,
  getAllProducts,
  getFeaturedProducts,
  getNewArrivals,
  getProductById,
  getSearchedProducts,
  removeProductImage,
  removeProductVariant,
  updateProduct,
  updateStock,
} from "./product.controller";
import validate from "../../middlewares/validation.middleware";
import multerUpload from "../../configs/multer";
import {
  AddProductVariantSchema,
  ProductFiltersSchema,
  ProductInputSchema,
  UpdateStockQuantitySchema,
} from "@web-shoes-e-comm/shared";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/new-arrivals", getNewArrivals);
router.get("/search", getSearchedProducts);

// Admin Routes
router.post(
  "/admin",
  protectRoute,
  adminRoute,
  validate(ProductInputSchema),
  multerUpload.single("thumbnail"),
  createProduct,
);
router.post(
  "/admin/count",
  protectRoute,
  adminRoute,
  validate(ProductFiltersSchema),
  countProducts,
);
router.put(
  "/admin/:productId",
  protectRoute,
  adminRoute,
  validate(ProductInputSchema),
  multerUpload.single("thumbnail"),
  updateProduct,
);
router.delete("/admin/:productId", protectRoute, adminRoute, deleteProduct);

// Product Images
router.post(
  "/admin/:productId/images",
  protectRoute,
  adminRoute,
  multerUpload.array("images"),
  addProductImages,
);
router.delete(
  "/admin/images/:imageId",
  protectRoute,
  adminRoute,
  removeProductImage,
);

//  Product Variants
router.post(
  "/admin/:productId/variants",
  protectRoute,
  adminRoute,
  validate(AddProductVariantSchema),
  addProductVariant,
);
router.patch(
  "/admin/variants/:variantId",
  protectRoute,
  adminRoute,
  validate(UpdateStockQuantitySchema),
  updateStock,
);
router.delete(
  "/admin/variants/:variantId",
  protectRoute,
  adminRoute,
  removeProductVariant,
);

router.get("/:productId", getProductById);

export default router;
