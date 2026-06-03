import {
  AddToWishlistInputs,
  FullWishlistItem,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";

export const findAll = async (userId: string): Promise<FullWishlistItem[]> => {
  const result = await db.query(
    `
    SELECT 
      wi.id AS item_id,

      p.id AS product_id,
      p.name AS product_name,
      p.slug AS product_slug,
      p.description AS product_description,
      p.price AS product_price,
      p.gender AS product_gender,
      p.thumbnail_url AS product_thumbnail_url,

      b.id AS brand_id,
      b.name AS brand_name,
      b.logo_url AS brand_logo_url,

      c.id AS category_id,
      c.name AS category_name

    FROM wishlist_items wi

    JOIN products p
      ON p.id = wi.product_id 

    JOIN brands b
      ON b.id = p.brand_id 

    JOIN categories c
      ON c.id = p.category_id
    
    WHERE wi.user_id = $1
    ORDER BY wi.created_at DESC;
    `,
    [userId],
  );

  return result.rows;
};

export const findById = async (
  userId: string,
  itemId: string,
): Promise<FullWishlistItem> => {
  const result = await db.query(
    `
    SELECT 
      wi.id AS item_id,

      p.id AS product_id,
      p.name AS product_name,
      p.slug AS product_slug,
      p.description AS product_description,
      p.price AS product_price,
      p.gender AS product_gender,
      p.thumbnail_url AS product_thumbnail_url,

      b.id AS brand_id,
      b.name AS brand_name,
      b.logo_url AS brand_logo_url,

      c.id AS category_id,
      c.name AS category_name

    FROM wishlist_items wi

    JOIN products p
      ON p.id = wi.product_id 

    JOIN brands b
      ON b.id = p.brand_id 

    JOIN categories c
      ON c.id = p.category_id
    
    WHERE wi.id = $1
      AND w.user_id = $2
    ORDER BY wi.created_at DESC;
    `,
    [itemId, userId],
  );

  return result.rows[0];
};

export const create = async (
  userId: string,
  payload: AddToWishlistInputs,
): Promise<FullWishlistItem> => {
  const { product_id } = payload;

  const result = await db.query(
    `
    INSERT INTO cart_items (
      user_id,
      product_id
    )
    VALUES ($1, $2)
    RETURNING *;
    `,
    [userId, product_id],
  );

  return result.rows[0];
};

export const removeById = async (
  userId: string,
  itemId: string,
): Promise<FullWishlistItem> => {
  const result = await db.query(
    `
    DELETE FROM wishlist_items
    WHERE id = $1
      AND user_id = $2
    RETURNING *;
    `,
    [itemId, userId],
  );

  return result.rows[0];
};

export const clear = async (userId: string): Promise<void> => {
  await db.query(
    `
    DELETE FROM cart_items 
    WHERE user_id = $1
    `,
    [userId],
  );
};
