import {
  AddProductImagePayload,
  AddProductVariantInputs,
  Product,
  ProductFilters,
  ProductImage,
  ProductInputs,
  ProductVariant,
  UpdateProductImagePayload,
  UpdateQuantityInputs,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";
import AppError from "../../utils/AppError";

export const count = async (filters: ProductFilters): Promise<number> => {
  const conditions: string[] = [];
  const values: (string | number | boolean)[] = [];

  const entries = Object.entries(filters) as [
    string,
    string | number | boolean,
  ][];

  entries.forEach(([key, value], index) => {
    conditions.push(`${key} = $${index + 1}`);
    values.push(value);
  });

  const whereClause =
    conditions.length > 0 ? `WHERE% ${conditions.join(" AND ")}` : "";

  const result = await db.query(
    `
    SELECT COUNT(*) 
    FROM products
    ${whereClause}
    `,
    values,
  );

  return Number(result.rows[0].count);
};

export const findAll = async (): Promise<Product[]> => {
  const result = await db.query(
    `
    SELECT * FROM products;
    `,
  );

  return result.rows;
};

export const findFeatured = async (): Promise<Product[]> => {
  const result = await db.query(
    `
    SELECT * 
    FROM products
    WHERE featured = true
    `,
  );

  return result.rows;
};

export const findNewArrivals = async (): Promise<Product[]> => {
  const result = await db.query(
    `
    SELECT * 
    FROM products 
    ORDER BY created_at DESC
    LIMIT 10;
    `,
  );

  return result.rows;
};

export const findSearched = async (query: string): Promise<Product[]> => {
  const result = await db.query(
    `
    SELECT * 
    FROM products
    WHERE search_vector @@ plainto_tsquery('english', $1)
    ORDER BY created_at DESC
    `,
    [query],
  );

  return result.rows;
};

export const findById = async (productId: string): Promise<Product> => {
  const result = await db.query(
    `
    SELECT *
    FROM products
    WHERE id = $1;
    `,
    [productId],
  );

  return result.rows[0];
};

export const create = async (payload: ProductInputs): Promise<Product> => {
  const {
    brand_id,
    category_id,
    name,
    slug,
    description,
    price,
    gender,
    status,
    thumbnail_url,
    thumbnail_path,
  } = payload;

  const result = await db.query(
    `
    INSERT INTO products (
      brand_id,
      category_id,
      name,
      slug,
      description,
      price,
      gender,
      status,
      thumbnail_url,
      thumbnail_path
      search_vector
    )
    VALUES (
      $1,
      $2,
      $3,
      $4,
      $5,
      $6,
      $7,
      $8,
      $9,
      $10,
      to_tsvector('english', coalesce($3, ''))
    )
    RETURNING *;
    `,
    [
      brand_id,
      category_id,
      name,
      slug,
      description,
      price,
      gender,
      status,
      thumbnail_url || null,
      thumbnail_path || null,
    ],
  );

  return result.rows[0];
};

export const updateById = async (
  productId: string,
  changes: Partial<ProductInputs>,
): Promise<Product> => {
  const updates = { ...changes };

  if (updates.name !== undefined) {
    Object.assign(updates, {
      search_vector: {
        sql: `to_tsvector('english', $PLACEHOLDER)`,
        value: updates.name,
      },
    });
  }

  const keys = Object.keys(updates);

  const values: unknown[] = [];
  const setClause = keys
    .map((key) => {
      const value = (updates as any)[key];

      if (typeof value === "object" && value !== null && "sql" in value) {
        values.push(value.value);

        return `${key} = ${value.sql.replace(
          "$PLACEHOLDER",
          `$${values.length}`,
        )}`;
      }

      values.push(value);
      return `${key} = $${values.length}`;
    })
    .join(", ");

  values.push(productId);

  const result = await db.query(
    `
    UPDATE products
    SET ${setClause}
    WHERE id = $${values.length}
    RETURNING *;
    `,
    values,
  );

  return result.rows[0];
};

export const deleteById = async (productId: string): Promise<Product> => {
  const result = await db.query(
    `
    DELETE FROM products
    WHERE id = $1;
    `,
    [productId],
  );

  return result.rows[0];
};

// Images
export const addImage = async (
  payload: AddProductImagePayload,
): Promise<ProductImage> => {
  const { product_id } = payload;

  const result = await db.query(
    `
    INSERT INTO product_images (product_id)
    VALUES ($1)
    RETURNING * 
    `,
    [product_id],
  );

  return result.rows[0];
};

export const updateImage = async (
  payload: UpdateProductImagePayload,
): Promise<ProductImage> => {
  const { id, product_id, image_url, image_path } = payload;

  const result = await db.query(
    `
    UPDATE product_images
    SET image_url = $1, image_path = $2
    WHERE id = $3
      AND product_id = $4
    RETURNING *
    `,
    [image_url, image_path, id, product_id],
  );

  return result.rows[0];
};

export const removeImage = async (imageId: string) => {
  const result = await db.query(
    `
    DELETE FROM product_images
    WHERE id = $1
    `,
    [imageId],
  );

  return result.rows[0];
};

// Variant
export const findVariant = async (
  payload: Partial<ProductVariant>,
): Promise<ProductVariant> => {
  const { product_id, size, color } = payload;

  const result = await db.query(
    `
    SELECT id 
    FROM product_variants
    WHERE product_id = $1
      AND size = $2
      AND color = $3;
    `,
    [product_id, size, color],
  );

  return result.rows[0];
};

export const findVariantById = async (
  variantId: string,
): Promise<ProductVariant> => {
  const result = await db.query(
    `
    SELECT * 
    FROM product_variants
    WHERE id = $1;
    `,
    [variantId],
  );

  return result.rows[0];
};

export const addVariant = async (
  payload: AddProductVariantInputs,
): Promise<ProductVariant> => {
  const { product_id, size, color, stock_quantity } = payload;

  const result = await db.query(
    `
    INSERT INTO product_variants (
      product_id,
      size,
      color, 
      stock_quantity
    )
    VALUES ($1, $2, $3, $4)
    RETURNING *;
    `,
    [product_id, size, color, stock_quantity],
  );

  return result.rows[0];
};

export const updateStock = async (
  variantId: string,
  payload: UpdateQuantityInputs,
): Promise<ProductVariant> => {
  const { stock_quantity } = payload;

  const result = await db.query(
    `
    UPDATE product_variants
    SET stock_quantity = $1
    WHERE id = $2
    RETURNING *;
    `,
    [stock_quantity, variantId],
  );

  return result.rows[0];
};

export const removeVariant = async (
  variantId: string,
): Promise<ProductVariant> => {
  const result = await db.query(
    `
    DELETE FROM product_variants 
    WHERE id = $1
    RETURNING *;
    `,
    [variantId],
  );

  return result.rows[0];
};

export const decrementStock = async (
  variantId: string,
  quantity: number,
): Promise<ProductVariant> => {
  const result = await db.query(
    `
    UPDATE product_variants
    SET stock_quantity = stock_quantity - $1
    WHERE id = $2
      AND stock_quantity >- $1
    RETURNING *;
    `,
    [quantity, variantId],
  );

  if (result.rowCount === 0) {
    throw new AppError("Insufficient stock", 400);
  }

  return result.rows[0];
};
