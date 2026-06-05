import { create } from "zustand";
import type { DashboardState } from "../types/dashboard.types";

const useDashboardStore = create<DashboardState>((set, get) => ({
  totalSales: 0,
  activeProducts: 0,
  totalOrders: 0,
  activeUsers: 0,

  fetchDashboardSummary: async () => {},
}));

export default useDashboardStore;
