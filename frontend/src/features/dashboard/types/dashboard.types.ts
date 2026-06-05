export interface DashboardState {
  totalSales: number;
  activeProducts: number;
  totalOrders: number;
  activeUsers: number;

  fetchDashboardSummary: () => Promise<void>;
}

export type DashboardSummary = Record<
  "totalSales" | "activeProducts" | "totalOrders" | "activeUsers",
  number
>;
