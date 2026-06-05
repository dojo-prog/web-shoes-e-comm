import { z } from "zod";
import { AddressSchema } from "./address.validator";

export const OrderStatusSchema = z.enum([
  "processing",
  "shipped",
  "delivered",
  "completed",
]);

export const PaymentStatusSchema = z.enum([
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const OrderItemSchema = z.object({
  id: z.string().uuid(),
  order_id: z.string().uuid(),
  product_variant_id: z.string().uuid(),
  product_name: z.string(),
  product_price: z.coerce.number(),
  selected_size: z.string(),
  selected_color: z.string(),
  quantity: z.coerce.number().int(),
  subtotal: z.coerce.number(),
});

export const BaseOrderSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid().optional(),
  shipping_address: z.string(),

  subtotal_amount: z.coerce.number(),
  tax_amount: z.coerce.number(),
  total_amount: z.coerce.number(),

  status: OrderStatusSchema,
  payment_status: PaymentStatusSchema,

  stripe_session_id: z.string().optional(),
  stripe_payment_intent_id: z.string().optional(),

  placed_at: z.string().nullable(),
  delivered_at: z.string().nullable(),
  completed_at: z.string().nullable(),
  created_at: z.string().nullable(),
});

export const FullOrderSchema = BaseOrderSchema.extend({
  items: OrderItemSchema.array(),
});

export const CreateCheckoutInputSchema = z.object({
  address_id: z.string().uuid({ message: "Invalid address ID" }),
});

export const UpdatePaymentStatusInputSchema = z.object({
  payment_status: PaymentStatusSchema,
});

export const CreateOrderInputSchema = z.object({
  shipping_address: AddressSchema,
  total_amount: z.coerce.number(),
  payment_status: PaymentStatusSchema,
  stripe_session_id: z.string().nullable,
  stripe_payment_intent_id: z.string().nullable,
});

export const CreateOrderItemInputSchema = z.object({
  order_id: z.string().uuid(),
  product_variant_id: z.string().uuid(),
  product_name: z.string().uuid(),
  product_price: z.coerce.number(),
  selected_size: z.string().uuid(),
  selected_color: z.string().uuid(),
  quantity: z.coerce.number().int(),
  subtotal: z.coerce.number(),
});

export const OrderFiltersSchema = z.object({
  status: OrderStatusSchema.optional(),
  payment_status: PaymentStatusSchema.optional(),
});
