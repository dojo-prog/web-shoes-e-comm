import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import {
  advanceOrderStatus,
  countOrders,
  createCheckoutSession,
  getAllOrders,
  getAllUserOrders,
  getOrderById,
  stripeWebhook,
  updatePaymentStatus,
} from "./order.controller";
import validate from "../../middlewares/validation.middleware";
import {
  CreateCheckoutInputSchema,
  OrderFiltersSchema,
  UpdatePaymentStatusInputSchema,
} from "@web-shoes-e-comm/shared/dist/schemas/order.validator";

const router = express.Router();

router.use(protectRoute);

router.get("/", getAllUserOrders);
router.post(
  "/checkout/session",
  validate(CreateCheckoutInputSchema),
  createCheckoutSession,
);
router.post("/webhook/stripe", stripeWebhook);

// Admin routes
router.get("/admin", adminRoute, getAllOrders);
router.post(
  "/admin/count",
  adminRoute,
  validate(OrderFiltersSchema),
  countOrders,
);
router.patch("/admin/:orderId/status", adminRoute, advanceOrderStatus);
router.patch(
  "/admin/:orderId/payment-status",
  adminRoute,
  validate(UpdatePaymentStatusInputSchema),
  updatePaymentStatus,
);

router.get("/:orderId", getOrderById);

export default router;
