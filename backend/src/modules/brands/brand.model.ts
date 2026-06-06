import {
  Brand,
  CreateBrandInput,
  UpdateBrandInput,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";

export const findAll = async (): Promise<Brand[]> => {
  const result = await db.query(
    `
    SELECT * FROM brands;
    `,
  );

  return result.rows;
};

export const findById = async (brandId: string): Promise<Brand> => {
  const result = await db.query(
    `
    SELECT *
    FROM brands
    WHERE id = $1;
    `,
    [brandId],
  );

  return result.rows[0];
};

export const findByName = async (name: string): Promise<Brand> => {
  const result = await db.query(
    `
    SELECT * FROM brands
    WHERE name = $1;
    `,
    [name],
  );

  return result.rows[0];
};

export const create = async (
  inputs: CreateBrandInput & {
    logo_url: string | null;
    logo_path: string | null;
  },
): Promise<Brand> => {
  const { name, logo_url, logo_path } = inputs;

  const result = await db.query(
    `
    INSERT INTO brands (
      name, 
      logo_url,
      logo_path
    )
    VALUES ($1, $2, $3)
    RETURNING *
    `,
    [name, logo_url, logo_path],
  );

  return result.rows[0];
};

export const update = async (
  brandId: string,
  changes: Partial<UpdateBrandInput>,
): Promise<Brand> => {
  const changesKeys = Object.keys(
    changes,
  ) as (keyof Partial<UpdateBrandInput>)[];

  const setClause = changesKeys.map((k, i) => `${k} = $${i + 1}`).join(", ");
  const values = changesKeys.map((k) => changes[k]);
  values.push(brandId);

  const result = await db.query(
    `
    UPDATE brands
    SET ${setClause}
    WHERE id = $${values.length}
    RETURNING *;
    `,
    values,
  );

  return result.rows[0];
};

export const findByIdAndDelete = async (brandId: string): Promise<Brand> => {
  const result = await db.query(
    `
    DELETE FROM brands
    WHERE id = $1
    `,
    [brandId],
  );

  return result.rows[0];
};
