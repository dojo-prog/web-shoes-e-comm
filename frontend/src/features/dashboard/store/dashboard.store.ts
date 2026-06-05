import { create } from "zustand";
import type { DashboardState } from "../types/dashboard.types";
import getErrorMessage from "../../../utils/error-handler";
import * as dashboardService from "../service/dashboard.service";

const useDashboardStore = create<DashboardState>((set, get) => ({
  summaryData: {
    totalSales: 0,
    activeProducts: 0,
    totalOrders: 0,
    activeUsers: 0,
  },

  fetchDashboardSummary: async () => {
    try {
      const { totalSales, activeProducts, totalOrders, activeUsers } =
        await dashboardService.fetchDashboardSummary();

      set({
        summaryData: { totalSales, activeProducts, totalOrders, activeUsers },
      });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchDashboardSummary error:", { error, message });
    }
  },
}));

export default useDashboardStore;
