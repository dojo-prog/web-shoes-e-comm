import { ErrorRequestHandler } from "express";

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors = err.errors || null;

  // Postgres errors
  if (err.code) {
    // Generic Errors
    switch (err.code) {
      case "23505":
        statusCode = 409;
        message = "Duplicate value";
        break;

      case "23503":
        statusCode = 400;
        message = "Referenced resource does not exist";
        break;

      case "23514":
        statusCode = 400;
        message = "Invalid field value";
        break;

      case "23502":
        statusCode = 400;
        message = "Missing required field";
        break;
    }
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Unauthorized - Invalid token";
  }

  if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Unauthorized - Token expired";
  }

  res.status(statusCode).json({ success: false, message, errors });
};

export default errorMiddleware;
