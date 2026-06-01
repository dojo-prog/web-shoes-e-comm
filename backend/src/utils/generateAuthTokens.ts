import jwt from "jsonwebtoken";
import ENV from "../configs/env";
import AppError from "./AppError";

export const generateAccessToken = (userId: string, role: string): string => {
  if (!ENV.ACCESS_TOKEN_SECRET) {
    throw new AppError(
      "Access token generation failed - No access token secret provided",
      500,
    );
  }

  const accessToken = jwt.sign({ id: userId, role }, ENV.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });

  return accessToken;
};

export const generateRefreshToken = (userId: string): string => {
  if (!ENV.REFRESH_TOKEN_SECRET) {
    throw new AppError(
      "Refresh token generation failed - No refresh token secret provided",
      500,
    );
  }

  const refreshToken = jwt.sign({ id: userId }, ENV.REFRESH_TOKEN_SECRET, {
    expiresIn: "3d",
  });

  return refreshToken;
};
