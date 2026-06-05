import {
  CreateCheckoutInputs,
  FullOrder,
  OrderFilters,
  PaymentStatus,
  UpdatePaymentStatusInputs,
} from "@web-shoes-e-comm/shared";
import * as orderModel from "./order.model";
import AppError from "../../utils/AppError";
import { CheckoutSession } from "../../types/order.types";
import stripe from "../../configs/stripe";
import ENV from "../../configs/env";
import db from "../../database/db";
import * as addressModel from "../addresses/address.model";
import * as cartModel from "../carts/cart.model";
import * as productModel from "../products/product.model";

export const countOrders = async (filters: OrderFilters): Promise<number> => {
  return await orderModel.count(filters);
};

export const getAllUserOrders = async (
  userId: string,
): Promise<FullOrder[]> => {
  return await orderModel.findAllById(userId);
};

export const getOrderById = async (
  userId: string,
  orderId: string,
): Promise<FullOrder> => {
  const order = await orderModel.findById(userId, orderId);

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  return order;
};

export const createCheckoutSession = async (
  userId: string,
  inputs: CreateCheckoutInputs,
): Promise<CheckoutSession> => {
  const { address_id } = inputs;

  // Validate Address
  const address = await addressModel.findById(userId, address_id);
  if (!address) {
    throw new AppError("Address not found", 404);
  }

  // Validate cart items
  const cartItems = await cartModel.findAll(userId);
  if (cartItems.length === 0) {
    throw new AppError("Cart is empty", 400);
  }

  // Validate stock
  for (const item of cartItems) {
    if (item.quantity > item.stock_quantity) {
      throw new AppError(
        `${item.product_name} exceeds available stock (${item.stock_quantity})`,
        400,
      );
    }
  }

  // Prepare line items
  const lineItems = cartItems.map((ci) => ({
    price_data: {
      currency: "php",
      product_data: {
        name: ci.product_name,
        images: ci.thumbnail_url ? [ci.thumbnail_url] : [],
      },
      unit_amount: Math.round(Number(ci.price) * 100),
    },
    quantity: ci.quantity,
  }));

  // Create checkout session
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],

    line_items: lineItems,

    mode: "payment",

    success_url: `${ENV.CLIENT_URL}/checkout/success`,
    cancel_url: `${ENV.CLIENT_URL}/checkout/cancel`,

    metadata: {
      user_id: userId,
      address_id: address_id,
    },
  });

  return session;
};

export const handleCheckoutCompleted = async (session: any): Promise<void> => {
  const user_id = session.metadata?.user_id;
  const address_id = session.metadata?.address_id;

  if (!user_id || !address_id) {
    throw new AppError("Missing checkout metadata", 400);
  }

  const existingOrder = await orderModel.findByStripeSessionId(session.id);

  if (existingOrder) {
    return;
  }

  await db.query("BEGIN");

  try {
    // Get address
    const address = await addressModel.findById(user_id, address_id);

    if (!address) {
      throw new AppError("Address not found", 404);
    }

    // Get latest cart
    const cartItems = await cartModel.findAll(user_id);

    if (cartItems.length === 0) {
      throw new AppError("Cart is empty", 400);
    }

    // Re-validate stock
    for (const item of cartItems) {
      if (item.quantity > item.stock_quantity) {
        throw new AppError(
          `${item.product_name} exceeds available stock (${item.stock_quantity})`,
          400,
        );
      }
      await productModel.decrementStock(item.variant_id, item.quantity);
    }

    // Calculate total
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0,
    );

    // Create order
    const orderPayload = {
      shipping_address: address,
      total_amount: totalAmount,
      payment_status: "paid" as PaymentStatus,
      stripe_session_id: session.id,
      stripe_payment_intent_id:
        (typeof session.payment_intent === "string"
          ? session.payment_intent
          : session.payment_intent?.id) ?? null,
    };

    const order = await orderModel.create(user_id, orderPayload);

    // Create order items
    for (const item of cartItems) {
      const subtotal = Number(item.price) * item.quantity;

      const itemPayload = {
        order_id: order.id,
        product_variant_id: item.variant_id,
        product_name: item.product_name,
        product_price: item.price,
        selected_size: item.size,
        selected_color: item.color,
        quantity: item.quantity,
        subtotal,
      };

      await orderModel.createOrderItem(itemPayload);
    }

    await cartModel.clear(user_id);

    await db.query("COMMIT");
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
};

export const getAllOrders = async (): Promise<FullOrder[]> => {
  return await orderModel.findAll();
};

export const advanceOrderStatus = async (
  orderId: string,
): Promise<FullOrder> => {
  return await orderModel.updateStatus(orderId);
};

export const updatePaymentStatus = async (
  orderId: string,
  inputs: UpdatePaymentStatusInputs,
): Promise<FullOrder> => {
  return await orderModel.updatePaymentStatus(orderId, inputs);
};
