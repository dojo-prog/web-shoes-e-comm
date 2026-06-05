import express from "express";
import validate from "../../middlewares/validation.middleware";
import { LoginSchema, RegisterSchema } from "@web-shoes-e-comm/shared";
import {
  getCurrentUser,
  login,
  logout,
  refreshAccessToken,
  register,
} from "./auth.controller";
import { protectRoute } from "../../middlewares/auth.middleware";

const router = express.Router();

router.get("/me", protectRoute, getCurrentUser);
router.post("/register", validate(RegisterSchema), register);
router.post("/login", validate(LoginSchema), login);
router.post("/logout", logout);
router.post("/refresh", refreshAccessToken);

export default router;
