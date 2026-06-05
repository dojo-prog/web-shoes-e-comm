import {
  BaseOrderSchema,
  CreateCheckoutInputSchema,
  CreateOrderInputSchema,
  CreateOrderItemInputSchema,
  FullOrderSchema,
  OrderFiltersSchema,
  OrderItemSchema,
  OrderStatusSchema,
  PaymentStatusSchema,
  UpdatePaymentStatusInputSchema,
} from "../schemas/order.validator";
import { z } from "zod";

export type OrderStatus = z.infer<typeof OrderStatusSchema>;
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;

export type BaseOrder = z.infer<typeof BaseOrderSchema>;
export type FullOrder = z.infer<typeof FullOrderSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;

export type CreateCheckoutInputs = z.infer<typeof CreateCheckoutInputSchema>;
export type UpdatePaymentStatusInputs = z.infer<
  typeof UpdatePaymentStatusInputSchema
>;

export type CreateOrderInputs = z.infer<typeof CreateOrderInputSchema>;
export type CreateOrderItemInputs = z.infer<typeof CreateOrderItemInputSchema>;

export type OrderFilters = z.infer<typeof OrderFiltersSchema>;
