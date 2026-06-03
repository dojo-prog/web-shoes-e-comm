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
import validate from "../../middlewares/validation.middleware";
import { addressSchema } from "@web-shoes-e-comm/shared";

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllUserAddress);
router.post("/", validate(addressSchema), addAddress);
router.get("/:addressId", getAddressById);
router.put("/:addressId", validate(addressSchema), updateAddress);
router.patch("/:addressId", setAsDefault);
router.get("/:addressId", removeAddress);

export default router;
