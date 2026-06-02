import { Category, CategoryInput } from "@web-shoes-e-comm/shared";
import db from "../../database/db";

export const findAll = async (): Promise<Category[]> => {
  const result = await db.query(
    `
    SELECT * FROM categories;
    `,
  );

  return result.rows;
};

export const findById = async (categoryId: string): Promise<Category> => {
  const result = await db.query(
    `
    SELECT * 
    FROM categories
    WHERE id = $1;
    `,
    [categoryId],
  );

  return result.rows[0];
};

export const findByName = async (name: string): Promise<Category> => {
  const result = await db.query(
    `
    SELECT * 
    FROM categories 
    WHERE name = $1;
    `,
    [name],
  );

  return result.rows[0];
};

export const create = async (payload: CategoryInput): Promise<Category> => {
  const { name, slug } = payload;

  const result = await db.query(
    `
    INSERT INTO categories (
      name,
      slug
    )
    VALUES ($1, $2)
    RETURNING *;
    `,
    [name, slug],
  );

  return result.rows[0];
};

export const findByIdAndUpdate = async (
  categoryId: string,
  changes: Partial<CategoryInput>,
): Promise<Category> => {
  const changesKeys = Object.keys(changes) as (keyof CategoryInput)[];

  const setClause = changesKeys.map((k, i) => `${k} = $${i + 1}`).join(", ");
  const values = changesKeys.map((k) => changes[k]);
  values.push(categoryId);

  const result = await db.query(
    `
    UPDATE categories
    SET ${setClause}
    WHERE id = $${values.length}
    RETURNING *;
    `,
    values,
  );

  return result.rows[0];
};

export const findByIdAndDelete = async (
  categoryId: string,
): Promise<Category> => {
  const result = await db.query(
    `
    DELETE FROM categories
    WHERE id = $1;
    `,
    [categoryId],
  );

  return result.rows[0];
};
