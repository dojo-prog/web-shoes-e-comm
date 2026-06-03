import Stripe from "stripe";
import ENV from "./env";
import AppError from "../utils/AppError";

if (!ENV.STRIPE_SECRET_KEY) {
  throw new AppError("No stripe secret key provided", 500);
}

const stripe: InstanceType<typeof Stripe> = new Stripe(ENV.STRIPE_SECRET_KEY);

export default stripe;
