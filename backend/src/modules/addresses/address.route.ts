import express from "express";
import { protectRoute } from "../../middlewares/auth.middleware";
import {
  addAddress,
  getAddressById,
  getAllUserAddress,
  removeAddress,
  setAsDefault,
  updateAddress,
} from "./address.controller";

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllUserAddress);
router.post("/", addAddress);
router.get("/:addressId", getAddressById);
router.put("/:addressId", updateAddress);
router.patch("/:addressId", setAsDefault);
router.get("/:addressId", removeAddress);

export default router;
