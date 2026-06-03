import {
  CreateOrderInputs,
  UpdatePaymentStatusInputs,
} from "@web-shoes-e-comm/shared/dist";

export const findAllById = async (userId: string) => {};
export const findById = async (userId: string, orderId: string) => {};
export const createOrder = async (
  userId: string,
  payload: CreateOrderInputs,
) => {};

// Admin models
export const findAll = async () => {};
export const updateStatus = (orderId: string) => {};
export const updatePaymentStatus = (
  orderId: string,
  payload: UpdatePaymentStatusInputs,
) => {};
