import {
  AddAddressInputs,
  Address,
  UpdateAddressInputs,
} from "@web-shoes-e-comm/shared";
import db from "../../database/db";
import AppError from "../../utils/AppError";

export const findAll = async (userId: string): Promise<Address[]> => {
  const result = await db.query(
    `
    SELECT * 
    FROM addresses 
    WHERE user_id = $1; 
    `,
    [userId],
  );

  return result.rows;
};

export const findById = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  const result = await db.query(
    `
    SELECT *
    FROM addresses 
    WHERE id = $1
      AND user_id = $2;
    `,
    [addressId, userId],
  );

  return result.rows[0];
};

export const create = async (
  userId: string,
  payload: AddAddressInputs,
): Promise<Address> => {
  const {
    receiver_name,
    phone,
    region,
    province,
    city,
    barangay,
    postal_code,
    street_address,
  } = payload;

  const result = await db.query(
    `
    INSERT INTO addresses (
      user_id,
      receiver_name,
      phone,
      region,
      province,
      city,
      barangay,
      postal_code,
      street_address
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *;
    `,
    [
      receiver_name,
      phone,
      region,
      province,
      city,
      barangay,
      postal_code,
      street_address,
    ],
  );

  return result.rows[0];
};

export const updateById = async (
  userId: string,
  addressId: string,
  changes: Partial<UpdateAddressInputs>,
): Promise<Address> => {
  const changesKeys = Object.keys(
    changes,
  ) as (keyof Partial<UpdateAddressInputs>)[];

  const setClause = changesKeys.map((k, i) => `${k} = $${i + 1}`).join(", ");
  const values = changesKeys.map((k) => changes[k]);
  values.push(addressId);
  values.push(userId);

  const result = await db.query(
    `
    UPDATE addresses 
    SET ${setClause}
    WHERE id = $${values.length - 1}
      AND user_id = $${values.length}
    RETURNING *;
    `,
    values,
  );

  return result.rows[0];
};

export const setDefault = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  await db.query("BEGIN");

  try {
    await db.query(
      `
      UPDATE addresses
      SET is_default = false
      WHERE user_id = $1;
      `,
      [userId],
    );

    const result = await db.query(
      `
      UPDATE addresses
      SET is_default = true 
      WHERE id = $1
        AND user_id = $2
      RETURNING *;
    `,
      [addressId, userId],
    );

    const updated = result.rows[0];

    if (!updated) {
      throw new AppError("Address not found", 404);
    }

    await db.query("COMMIT");

    return updated;
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
};

export const removeById = async (
  userId: string,
  addressId: string,
): Promise<Address> => {
  const result = await db.query(
    `
    DELETE FROM addresses
    WHERE id = $1
      AND user_id = $2
    RETURNING *;
    `,
    [addressId, userId],
  );

  return result.rows[0];
};
