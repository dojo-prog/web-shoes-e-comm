import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  createBrand,
  deleteBrand,
  getAllBrands,
  getBrandById,
  updateBrand,
} from "./brand.controller";
import multerUpload from "../../configs/multer";

const router = express.Router();

router.get("/", getAllBrands);
router.post(
  "/admin",
  protectRoute,
  adminRoute,
  multerUpload.single("logo"),
  createBrand,
);
router.put(
  "/admin/:brandId",
  protectRoute,
  adminRoute,
  multerUpload.single("logo"),
  updateBrand,
);
router.delete("/admin/:brandId", protectRoute, adminRoute, deleteBrand);
router.get("/:brandId", getBrandById);

export default router;
