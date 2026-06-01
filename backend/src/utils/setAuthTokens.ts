import { Response } from "express";
import ENV from "../configs/env";

export const setAuthTokens = (
  res: Response,
  accessToken: string,
  refreshToken?: string,
) => {
  const cookieOptions = {
    httpOnly: true,
    secure: ENV.NODE_ENV === "production",
    sameSite: "strict" as const,
  };

  res.cookie("accessToken", accessToken, {
    ...cookieOptions,
    maxAge: 15 * 60 * 1000,
  });

  if (refreshToken) {
    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });
  }
};
