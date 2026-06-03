import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  advanceOrderStatus,
  createCheckoutSession,
  getAllOrders,
  getAllUserOrders,
  getOrderById,
  stripeWebhook,
  updatePaymentStatus,
} from "./order.controller";

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllUserOrders);
router.post("/checkout/session", createCheckoutSession);
router.post("/webhook/stripe", stripeWebhook);

// Admin routes
router.get("/admin", adminRoute, getAllOrders);
router.patch("/admin/:orderId/status", adminRoute, advanceOrderStatus);
router.patch("/admin/:orderId/payment-status", adminRoute, updatePaymentStatus);

router.get("/:orderId", getOrderById);

export default router;
