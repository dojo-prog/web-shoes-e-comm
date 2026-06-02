import {
  AddCartItemInputs,
  FullCartItem,
  UpdateItemQuantityInputs,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";

export const findAll = async (userId: string): Promise<FullCartItem[]> => {
  const result = await db.query(
    `
    SELECT 
      ci.id AS item_id,
      ci.quantity, 

      pv.id AS variant_id,
      pv.size, 
      pv.color, 
      pv.stock_quantity,

      p.id AS product_id, 
      p.name AS product_name,
      p.slug AS product_slug, 
      p.price,
      p.thumbnail_url,
      p.status,
      
      b.id AS brand_id,
      b.name AS brand_name, 

      c.id AS category_id,
      c.name AS category_name

    FROM cart_items ci

    JOIN product_variants pv 
      ON pv.id = ci.product_variant_id

    JOIN products p
      ON p.id = pv.product_id

    JOIN brands b
      ON b.id = p.brand_id

    JOIN categories c 
      ON c.id = p.category_id

    WHERE ci.user_id = $1 
      AND p.status = 'active'
    ORDER BY ci.created_at DESC;
    `,
    [userId],
  );

  return result.rows;
};

export const findById = async (
  userId: string,
  itemId: string,
): Promise<FullCartItem> => {
  const result = await db.query(
    `
    SELECT 
      ci.id AS item_id,
      ci.quantity, 

      pv.id AS variant_id,
      pv.size, 
      pv.color, 
      pv.stock_quantity,

      p.id AS product_id, 
      p.name AS product_name,
      p.slug AS product_slug, 
      p.price,
      p.thumbnail_url,
      p.status,
      
      b.id AS brand_id,
      b.name AS brand_name, 

      c.id AS category_id,
      c.name AS category_name

    FROM cart_items ci

    JOIN product_variants pv 
      ON pv.id = ci.product_variant_id

    JOIN products p
      ON p.id = pv.product_id

    JOIN brands b
      ON b.id = p.brand_id

    JOIN categories c 
      ON c.id = p.category_id

    WHERE ci.id = $1 
      AND ci.user_id = $2
      AND p.status = 'active'
    `,
    [itemId, userId],
  );

  return result.rows[0];
};

export const addItem = async (
  userId: string,
  payload: AddCartItemInputs,
): Promise<FullCartItem> => {
  const { product_variant_id, quantity } = payload;

  const insertResult = await db.query(
    `
    INSERT INTO cart_items (
      user_id,
      product_variant_id,
      quantity
    )
    VALUES ($1, $2, $3)
    RETURNING id;
    `,
    [userId, product_variant_id, quantity],
  );

  const initItem = insertResult.rows[0];

  return await findById(userId, initItem.id);
};

export const updateQuantity = async (
  userId: string,
  itemId: string,
  payload: UpdateItemQuantityInputs,
): Promise<FullCartItem> => {
  const { quantity } = payload;

  const result = await db.query(
    `
    UPDATE cart_items
    SET quantity = $1
    WHERE id = $2
      AND user_id = $3
    RETURNING id; 
    `,
    [quantity, itemId, userId],
  );

  const updated = result.rows[0];

  return await findById(userId, updated.id);
};

export const removeItem = async (
  userId: string,
  itemId: string,
): Promise<FullCartItem> => {
  const item = await findById(userId, itemId);

  await db.query(
    `
    DELETE FROM cart_items
    WHERE id = $1
      AND user_id = $2;
    `,
  );

  return item;
};

export const clear = async (userId: string): Promise<void> => {
  await db.query(
    `
    DELETE FROM cart_items
    WHERE user_id = $1;
    `,
    [userId],
  );
};
