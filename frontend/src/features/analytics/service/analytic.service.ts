import type { DashboardSummary } from "@web-shoes-e-comm/shared";
import axios from "../../../lib/axios";

export const fetchDashboardSummary = async (): Promise<DashboardSummary> => {
  const res = await axios.get("/analytics/dashboard/summary");

  return res.data.dashboardSummaryData;
};
