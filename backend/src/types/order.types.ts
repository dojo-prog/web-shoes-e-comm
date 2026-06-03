import stripe from "../configs/stripe";

export type CheckoutSession = Awaited<
  ReturnType<typeof stripe.checkout.sessions.create>
>;
