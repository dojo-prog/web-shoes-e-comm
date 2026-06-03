import Stripe from "stripe";
import { Controller } from "../../types/handlers";
import * as orderService from "./order.service";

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

export const stripeWebhook: Controller = async (req, res, next) => {};

// Admin endpoints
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
