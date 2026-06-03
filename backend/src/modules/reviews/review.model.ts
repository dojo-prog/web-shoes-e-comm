import {
  CreateProductReviewInputs,
  FullReview,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";
import AppError from "../../utils/AppError";

export const findAllUserReviews = async (
  userId: string,
): Promise<FullReview[]> => {
  const result = await db.query(
    `
    SELECT 
      r.id,
      r.product_id,
      r.rating,
      r.comment,
      r.created_at,

      p.name AS product_name,
      p.price AS price,
      p.gender AS product_gender,
      p.thumbnail_url,

      b.id AS brand_id,
      b.name AS brand_name,

      c.id AS category_id,
      c.name AS category_name,
    
    FROM reviews r

    JOIN products p
      ON p.id = r.product_id

    JOIN brands b 
      ON b.id = p.brand_id

    JOIN categories c
      ON c.id = p.category_id

    WHERE r.user_id = $1

    ORDER BY created_at DESC;
    `,
    [userId],
  );

  return result.rows;
};

export const findAllProductReviews = async (
  productId: string,
): Promise<FullReview[]> => {
  const result = await db.query(
    `
    SELECT 
      r.id,
      r.product_id,
      r.rating,
      r.comment,
      r.created_at,

      p.name AS product_name,
      p.price AS price,
      p.gender AS product_gender,
      p.thumbnail_url,

      b.id AS brand_id,
      b.name AS brand_name,

      c.id AS category_id,
      c.name AS category_name,
    
    FROM reviews r

    JOIN products p
      ON p.id = r.product_id

    JOIN brands b 
      ON b.id = p.brand_id

    JOIN categories c
      ON c.id = p.category_id

    WHERE r.produc_id = $1

    ORDER BY created_at DESC;
    `,
    [productId],
  );

  return result.rows;
};

export const findById = async (reviewId: string): Promise<FullReview> => {
  const result = await db.query(
    `
    SELECT 
      r.id,
      r.product_id,
      r.rating,
      r.comment,
      r.created_at,

      p.name AS product_name,
      p.price AS price,
      p.gender AS product_gender,
      p.thumbnail_url,

      b.id AS brand_id,
      b.name AS brand_name,

      c.id AS category_id,
      c.name AS category_name,
    
    FROM reviews r

    JOIN products p
      ON p.id = r.product_id

    JOIN brands b 
      ON b.id = p.brand_id

    JOIN categories c
      ON c.id = p.category_id

    WHERE r.id = $1

    ORDER BY created_at DESC;
    `,
    [reviewId],
  );

  return result.rows[0];
};

export const create = async (
  userId: string,
  productId: string,
  payload: CreateProductReviewInputs,
): Promise<FullReview> => {
  const { rating, comment } = payload;

  const result = await db.query(
    `
    INSERT INTO reviews (
      user_id,
      product_id, 
      rating, 
      comment
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id; 
    `,
    [userId, productId, rating, comment ?? null],
  );

  const newReview = result.rows[0];

  return await findById(newReview.id);
};

export const deleteById = async (
  userId: string,
  reviewId: string,
): Promise<FullReview> => {
  const result = await db.query(
    `
    DELETE FROM reviews
    WHERE id = $1
      AND user_id = $2
    RETURNING id;
    `,
    [reviewId, userId],
  );

  if (result.rowCount === 0) {
    throw new AppError("Review removal failed", 500);
  }

  return await findById(reviewId);
};
