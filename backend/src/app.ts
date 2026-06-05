import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import ENV from "./configs/env";
import errorMiddleware from "./middlewares/error.middleware";
import addressRouter from "./modules/addresses/address.route";
import authRouter from "./modules/auth/auth.route";
import brandRouter from "./modules/brands/brand.route";
import cartRouter from "./modules/carts/cart.route";
import categoryRouter from "./modules/categories/category.route";
import orderRouter from "./modules/orders/order.route";
import productRouter from "./modules/products/product.route";
import reviewRouter from "./modules/reviews/review.route";
import wishlistRouter from "./modules/wishlists/wishlist.route";
import analyticRouter from "./modules/analytics/analytic.route";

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
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/brands", brandRouter);
app.use("/api/v1/categories", categoryRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/carts", cartRouter);
app.use("/api/v1/wishlists", wishlistRouter);
app.use("/api/v1/addresses", addressRouter);
app.use("/api/v1/orders", orderRouter);
app.use("/api/v1/reviews", reviewRouter);
app.use("/api/v1/analytics", analyticRouter);

// Error Middleware
app.use(errorMiddleware);

export default app;
