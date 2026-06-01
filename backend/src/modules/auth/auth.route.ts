import express from "express";
import validate from "../../middlewares/validation.middleware";
import { loginSchema, registerSchema } from "@web-shoes-e-comm/shared";
import { getCurrentUser, login, logout, register } from "./auth.controller";
import { protectRoute } from "../../middlewares/auth.middleware";

const router = express.Router();

router.get("/me", protectRoute, getCurrentUser);
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);

export default router;
