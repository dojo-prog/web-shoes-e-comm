import ENV from "../configs/env";
import { Middleware } from "../types/handlers";
import AppError from "../utils/AppError";
import jwt from "jsonwebtoken";
import * as authModel from "../modules/auth/auth.model";
import { AccessTokenPayload } from "../types/auth.types";

export const protectRoute: Middleware = async (req, res, next) => {
  const accessToken = req.cookies.accessToken;

  if (!accessToken) {
    throw new AppError("Unauthorized - No token provided", 401);
  }

  if (!ENV.ACCESS_TOKEN_SECRET) {
    return next(
      new AppError(
        "Access token generation failed - No access token secret provided",
        500,
      ),
    );
  }

  const decoded = jwt.verify(
    accessToken,
    ENV.ACCESS_TOKEN_SECRET,
  ) as AccessTokenPayload;

  if (!decoded || !decoded.id || !decoded.role) {
    return next(new AppError("Unauthorized - Invalid token", 401));
  }

  const user = await authModel.findById(decoded.id);

  req.user = user;

  next();
};

export const adminRoute: Middleware = async (req, res, next) => {
  const user = req.user;

  if (user?.role !== "admin") {
    return next(
      new AppError("Forbidden - You don't have access to this resource", 403),
    );
  }

  next();
};
