import type { DashboardSummary } from "@web-shoes-e-comm/shared/dist";

export interface DashboardState {
  summaryData: DashboardSummary;

  fetchDashboardSummary: () => Promise<void>;
}
