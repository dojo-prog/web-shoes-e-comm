import Stripe from "stripe";
import { Controller } from "../../types/handlers";
import * as orderService from "./order.service";
import AppError from "../../utils/AppError";
import stripe from "../../configs/stripe";
import ENV from "../../configs/env";

export const getAllUserOrders: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const orders = await orderService.getAllUserOrders(user!.id);

    res.status(200).json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

export const getOrderById: Controller = async (req, res, next) => {
  try {
    const user = req.user;
    const orderId = req.params.orderId as string;

    const order = await orderService.getOrderById(user!.id, orderId);

    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

export const createCheckoutSession: Controller = async (req, res, next) => {
  try {
    const user = req.user;

    const session = await orderService.createCheckoutSession(
      user!.id,
      req.body,
    );

    res.status(201).json({ success: true, checkoutUrl: session.url });
  } catch (error) {
    next(error);
  }
};

export const stripeWebhook: Controller = async (req, res, next) => {
  try {
    const signature = req.headers["stripe-signature"];

    if (!signature) {
      throw new AppError("Missing stripe signature", 400);
    }

    if (!ENV.STRIPE_WEBHOOK_SECRET) {
      throw new AppError("Missing stripe webhook secret env", 500);
    }

    const event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      ENV.STRIPE_WEBHOOK_SECRET,
    );

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;

        await orderService.handleCheckoutCompleted(session);

        break;
      }

      default:
        break;
    }

    res.status(200).json({ recieved: true });
  } catch (error) {
    next(error);
  }
};

// Admin endpoints
export const countOrders: Controller = async (req, res, next) => {
  try {
    const count = await orderService.countOrders(req.body);

    res.status(200).json({ success: true, count });
  } catch (error) {
    next(error);
  }
};

export const getAllOrders: Controller = async (req, res, next) => {
  try {
    const orders = await orderService.getAllOrders();

    res.status(200).json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

export const advanceOrderStatus: Controller = async (req, res, next) => {
  try {
    const orderId = req.params.orderId as string;

    const updatedOrder = await orderService.advanceOrderStatus(orderId);

    res.status(200).json({
      success: true,
      message: `Order status updated to ${updatedOrder.status}`,
      updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePaymentStatus: Controller = async (req, res, next) => {
  try {
    const orderId = req.params.orderId as string;

    const updatedOrder = await orderService.updatePaymentStatus(
      orderId,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: `Payment status updated to ${updatedOrder.payment_status}`,
      updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};
