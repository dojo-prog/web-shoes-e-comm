import { z } from "zod";
import { DashboardSummarySchema } from "../schemas/analytic.validator";

export type DashboardSummary = z.infer<typeof DashboardSummarySchema>;
