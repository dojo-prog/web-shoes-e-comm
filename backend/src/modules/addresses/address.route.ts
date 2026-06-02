import express from "express";
import { protectRoute } from "../../middlewares/auth.middleware";
import {
  addAddress,
  getAddressById,
  getAllUserAddress,
  removeAddress,
  updateAddress,
} from "./address.controller";

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllUserAddress);
router.post("/", addAddress);
router.get("/:addressId", getAddressById);
router.put("/:addressId", updateAddress);
router.get("/:addressId", removeAddress);

export default router;
