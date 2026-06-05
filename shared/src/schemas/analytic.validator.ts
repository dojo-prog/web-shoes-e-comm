import { z } from "zod";

export const DashboardSummarySchema = z.object({
  total_sales: z.coerce.number(),
  active_products: z.coerce.number(),
  total_orders: z.coerce.number(),
  active_users: z.coerce.number(),
});
