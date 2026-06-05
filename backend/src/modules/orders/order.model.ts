import {
  BaseOrder,
  CreateOrderInputs,
  CreateOrderItemInputs,
  FullOrder,
  OrderFilters,
  OrderItem,
  OrderStatus,
  UpdatePaymentStatusInputs,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";
import AppError from "../../utils/AppError";

export const count = async (filters: OrderFilters): Promise<number> => {
  const conditions: string[] = [];
  const values: string[] = [];

  const entries = Object.entries(filters) as [keyof OrderFilters, string][];

  entries.forEach(([key, value]) => {
    conditions.push(`${key} = $${value + 1}`);
    values.push(value);
  });

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await db.query(
    `
    SELECT COUNT(*)
    FROM orders 
    ${whereClause}
    `,
    values,
  );

  return Number(result.rows[0].count);
};

export const findAllById = async (userId: string): Promise<FullOrder[]> => {
  const result = await db.query(
    `
    SELECT 
      o.id,
      o.subtotal_amount, 
      o.tax_amount,
      o.total_amount,
      o.status,
      o.payment_status,
      o.placed_at,
      o.delivered_at,
      o.completed_at,
      o.created_at,

    COALESCE(
      json_agg(
        json_build_object(
          'id', oi.id,
          'order_id', oi.order_id,
          'product_variant_id', oi.product_variant_id,
          'product_name', oi.product_name,
          'product_price', oi.product_price,
          'selected_size', oi.selected_size,
          'selected_color', oi.selected_color,
          'quantity', oi.quantity,
          'subtotal', oi.subtotal
        )
      ) FILTER (WHERE oi.id IS NOT NULL),
      '[]'
    ) AS items

    FROM orders o

    LEFT JOIN order_items oi
      ON oi.order_id = o.id

    WHERE o.user_id = $1
    GROUP BY o.id
    ORDER BY o.created_at DESC;    
    `,
    [userId],
  );

  return result.rows;
};

export const findById = async (
  userId: string,
  orderId: string,
): Promise<FullOrder> => {
  const result = await db.query(
    `
    SELECT 
      o.id,
      o.subtotal_amount, 
      o.tax_amount,
      o.total_amount,
      o.status,
      o.payment_status,
      o.placed_at,
      o.delivered_at,
      o.completed_at,
      o.created_at,

    COALESCE(
      json_agg(
        json_build_object(
          'id', oi.id,
          'order_id', oi.order_id,
          'product_variant_id', oi.product_variant_id,
          'product_name', oi.product_name,
          'product_price', oi.product_price,
          'selected_size', oi.selected_size,
          'selected_color', oi.selected_color,
          'quantity', oi.quantity,
          'subtotal', oi.subtotal
        )
      ) FILTER (WHERE oi.id IS NOT NULL),
      '[]'
    ) AS items

    FROM orders o

    LEFT JOIN order_items oi
      ON oi.order_id = o.id

    WHERE o.id = $1 
      AND o.user_id = $2
    GROUP BY o.id
    ORDER BY o.created_at DESC;    
    `,
    [orderId, userId],
  );

  if (!result.rows[0]) {
    throw new AppError("Order not found", 404);
  }

  return result.rows[0];
};

export const findByStripeSessionId = async (
  sessionId: string,
): Promise<FullOrder> => {
  const result = await db.query(
    `
    SELECT 
      o.id,
      o.subtotal_amount 
      o.tax_amount,
      o.total_amount,
      o.status,
      o.payment_status,
      o.placed_at,
      o.delivered_at,
      o.completed_at,
      o.created_at,

    COALESCE(
      json_agg(
        json_build_object(
          'id', oi.id,
          'order_id', oi.order_id,
          'product_variant_id', oi.product_variant_id,
          'product_name', oi.product_name,
          'product_price', oi.product_price,
          'selected_size', oi.selected_size,
          'selected_color', oi.selected_color,
          'quantity', oi.quantity,
          'subtotal', oi.subtotal
        )
      ) FILTER (WHERE oi.id IS NOT NULL),
      '[]'
    ) AS items

    FROM orders o

    LEFT JOIN order_items oi
      ON oi.order_id = o.id

    WHERE o.stripe_session_id = $1 
    GROUP BY o.id
    ORDER BY o.created_at DESC;    
    `,
    [sessionId],
  );

  if (!result.rows[0]) {
    throw new AppError("Order not found", 404);
  }

  return result.rows[0];
};

export const create = async (
  userId: string,
  payload: CreateOrderInputs,
): Promise<BaseOrder> => {
  const {
    shipping_address,
    total_amount,
    payment_status,
    stripe_session_id,
    stripe_payment_intent_id,
  } = payload;

  const result = await db.query(
    `
    INSERT INTO orders (
      user_id,
      shipping_address,
      total_amount,
      payment_status,
      stripe_session_id,
      stripe_payment_intent_id
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
    `,
    [
      userId,
      JSON.stringify(shipping_address),
      total_amount,
      payment_status,
      stripe_session_id ?? null,
      stripe_payment_intent_id ?? null,
    ],
  );

  return result.rows[0];
};

export const createOrderItem = async (
  payload: CreateOrderItemInputs,
): Promise<OrderItem> => {
  const {
    order_id,
    product_variant_id,
    product_name,
    product_price,
    selected_size,
    selected_color,
    quantity,
    subtotal,
  } = payload;

  const payloadKeys = Object.keys(payload);
  const placeholders = payloadKeys.map((_, i) => `$${i + 1}`).join(", ");

  const result = await db.query(
    `
    INSERT INTO order_items (
      order_id,
      product_variant_id,
      product_name,
      product_price,
      selected_size,
      selected_color,
      quantity,
      subtotal
    )
    VALUES (${placeholders})
    `,
    [
      order_id,
      product_variant_id,
      product_name,
      product_price,
      selected_size,
      selected_color,
      quantity,
      subtotal,
    ],
  );

  return result.rows[0];
};

// Admin models
export const findAll = async (): Promise<FullOrder[]> => {
  const result = await db.query(
    `
    SELECT 
      o.id,
      o.subtotal_amount,
      o.tax_amount,
      o.total_amount,
      o.status,
      o.payment_status,
      o.placed_at,
      o.delivered_at,
      o.completed_at,
      o.created_at,

    COALESCE(
      json_agg(
        json_build_object(
          'id', oi.id,
          'order_id', oi.order_id,
          'product_variant_id', oi.product_variant_id,
          'product_name', oi.product_name,
          'product_price', oi.product_price,
          'selected_size', oi.selected_size,
          'selected_color', oi.selected_color,
          'quantity', oi.quantity,
          'subtotal', oi.subtotal
        )
      ) FILTER (WHERE oi.id IS NOT NULL),
      '[]'
    ) AS items

    FROM orders o

    LEFT JOIN order_items oi
      ON oi.order_id = o.id

    GROUP BY o.id
    ORDER BY o.created_at DESC;    
    `,
  );

  return result.rows;
};

export const updateStatus = async (orderId: string): Promise<FullOrder> => {
  const result = await db.query(
    `
    UPDATE orders
    SET status = CASE status
      WHEN 'processing' THEN 'shipped'
      WHEN 'shipped' THEN 'delivered'
      WHEN 'delivered' THEN 'completed'
      ELSE status
    END
    WHERE id = $1
    RETURNING id, user_id; 
    `,
    [orderId],
  );

  const updated = result.rows[0];

  if (!updated) {
    throw new AppError("Order not found", 400);
  }

  return await findById(updated.user_id, updated.id);
};

export const updatePaymentStatus = async (
  orderId: string,
  payload: UpdatePaymentStatusInputs,
): Promise<FullOrder> => {
  const { payment_status } = payload;

  const result = await db.query(
    `
    UPDATE orders
    SET payment_status = $1 
    WHERE id = $2
    RETURNING id, user_id;
    `,
    [payment_status, orderId],
  );

  const updated = result.rows[0];

  if (!updated) {
    throw new AppError("Order not found", 404);
  }

  return await findById(updated.user_id, updated.id);
};
