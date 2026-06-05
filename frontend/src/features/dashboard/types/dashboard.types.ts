export interface DashboardState {
  summaryData: DashboardSummary;

  fetchDashboardSummary: () => Promise<void>;
}

export type DashboardSummary = Record<
  "totalSales" | "activeProducts" | "totalOrders" | "activeUsers",
  number
>;
