import { ResgisterInputs, User } from "@web-shoes-e-comm/shared";
import db from "../../database/db";

export const findByEmail = async (
  email: string,
): Promise<{ id: string; hash_password: string }> => {
  const result = await db.query(
    `
    SELECT id, hash_password 
    FROM users
    WHERE email = $1;
    `,
    [email],
  );

  return result.rows[0];
};

export const create = async (
  userData: Partial<ResgisterInputs>,
): Promise<User> => {
  const { fname, lname, email, password } = userData;

  const result = await db.query(
    `
    INSERT INTO users (
      fname, 
      lname,
      email,
      hash_password, 
    ) 
    VALUES ($1, $2, $3, $4)
    RETURNING 
      id, 
      fname, 
      lname, 
      email, 
      avatar_url, 
      avatar_path, 
      role, 
      phone, 
      updated_at, 
      created_at;
    `,
    [fname, lname, email, password],
  );

  return result.rows[0];
};

export const findById = async (id: string): Promise<User> => {
  const result = await db.query(
    `
    SELECT
      id, 
      fname, 
      lname, 
      email, 
      avatar_url, 
      avatar_path, 
      role, 
      phone, 
      updated_at, 
      created_at
    FROM users
    WHERE id = $1;
    `,
    [id],
  );

  return result.rows[0];
};
