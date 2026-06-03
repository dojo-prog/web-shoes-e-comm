export interface BaseOrder {
  id: string;
  user_id: string;
  shipping_address: string;

  subtotal_amount: number;
  tax_amount: number;
  total_amount: number;

  status: OrderStatus;
  payment_status: PaymentStatus;

  placed_at: string | null;
  delivered_at: string | null;
  completed_at: string | null;
  created_at: string | null;
}

export interface FullOrder extends BaseOrder {
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_variant_id: string;
  product_name: string;
  product_price: number;
  selected_size: string;
  selected_color: string;
  quantity: number;
  subtotal: number;
}

export interface CreateCheckoutInputs {
  address_id: string;
}

export interface UpdatePaymentStatusInputs {
  payment_status: PaymentStatus;
}

export type OrderStatus = "processing" | "shipped" | "delivered" | "completed";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface CreateOrderInputs {
  user_id: string;
  shipping_address: string;

  subtotal_amount: number | null;
  tax_amount: number | null;
  total_amount: number | null;

  status?: OrderStatus;
  payment_status?: PaymentStatus;
}

export interface CreateOrderItemInputs {
  order_id: string;
  product_variant_id: string;
  product_name: string;
  product_price: number;
  selected_size: string;
  selected_color: string;
  quantity: number;
  subtotal: number;
}
