import { ZodTypeAny } from "zod";
import AppError from "../utils/AppError";
import { NextFunction, Request, Response } from "express";

const validate = (schema: ZodTypeAny) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const combinedData = {
      ...req.body,
      ...req.file,
      ...req.files,
    };

    const result = schema.safeParse(combinedData);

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
