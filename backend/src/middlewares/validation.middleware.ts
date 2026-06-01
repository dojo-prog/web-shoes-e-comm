import { ZodTypeAny } from "zod";
import AppError from "../utils/AppError";
import { NextFunction, Request, Response } from "express";

const validate = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(
        new AppError("Validation Error", 400, {
          errors: result.error.flatten().fieldErrors,
        }),
      );
    }

    req.body = result.data;

    next();
  };
};

export default validate;
