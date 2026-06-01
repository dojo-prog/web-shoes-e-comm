import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ENV from "./configs/env";
import errorMiddleware from "./middlewares/error.middleware";

const app = express();

// Cors Config
app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  }),
);

// Global Middlewares
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

// Routers

// Error Middleware
app.use(errorMiddleware);

export default app;
