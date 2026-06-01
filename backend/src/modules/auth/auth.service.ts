import {
  capitalize,
  LoginInputs,
  ResgisterInputs,
  User,
} from "@web-shoes-e-comm/shared";
import * as authModel from "./auth.model";
import AppError from "../../utils/AppError";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/generateAuthTokens";

export const register = async (
  inputs: ResgisterInputs,
): Promise<{ user: User; accessToken: string; refreshToken: string }> => {
  const { fname, lname, email, password } = inputs;

  const existing = await authModel.findByEmail(email);

  if (existing) {
    throw new AppError("Email already used", 400);
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const payload = {
    fname: capitalize(fname),
    lname: capitalize(lname),
    email: email.trim().toLowerCase(),
    password: hashedPassword,
  };

  const newUser = await authModel.create(payload);

  const accessToken = generateAccessToken(newUser.id, newUser.role);
  const refreshToken = generateRefreshToken(newUser.id);

  return { user: newUser, accessToken, refreshToken };
};

export const login = async (inputs: LoginInputs) => {
  const { email, password } = inputs;

  const existing = await authModel.findByEmail(email);

  if (!existing) {
    throw new AppError("Invalid email or password", 400);
  }

  const correctPassword = await bcrypt.compare(
    password,
    existing.hash_password,
  );

  if (!correctPassword) {
    throw new AppError("Invalid email or password", 400);
  }

  const user = await authModel.findById(existing.id);

  const accessToken = generateAccessToken(user.id, user.role);
  const refreshToken = generateRefreshToken(user.id);

  return { user, accessToken, refreshToken };
};
