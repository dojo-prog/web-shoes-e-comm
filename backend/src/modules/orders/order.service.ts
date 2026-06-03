import {
  CreateCheckoutInputs,
  UpdatePaymentStatusInputs,
} from "@web-shoes-e-comm/shared";

export const getAllUserOrders = async (userId: string) => {};
export const getOrderById = async (userId: string, orderId: string) => {};
export const createCheckoutSession = async (
  userId: string,
  inputs: CreateCheckoutInputs,
) => {};
export const getAllOrders = async () => {};
export const advanceOrderStatus = async (orderId: string) => {};
export const updatePaymentStatus = async (
  orderId: string,
  inputs: UpdatePaymentStatusInputs,
) => {};
