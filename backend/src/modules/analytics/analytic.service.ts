import { DashboardSummary } from "@web-shoes-e-comm/shared";
import * as analyticModel from "./analytic.model";

export const getDashboardSummaryData = async (): Promise<DashboardSummary> => {
  return await analyticModel.findDashboardSummary();
};
