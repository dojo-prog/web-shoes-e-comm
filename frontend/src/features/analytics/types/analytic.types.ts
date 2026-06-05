import type { DashboardSummary } from "@web-shoes-e-comm/shared/dist";

export interface AnalyticState {
  summaryData: DashboardSummary;

  fetchDashboardSummary: () => Promise<void>;
}
