import { create } from "zustand";
import type { DashboardState } from "../types/dashboard.types";
import getErrorMessage from "../../../utils/error-handler";
import * as dashboardService from "../service/dashboard.service";

const useDashboardStore = create<DashboardState>((set, get) => ({
  summaryData: {
    total_sales: 0,
    active_products: 0,
    total_orders: 0,
    active_users: 0,
  },

  fetchDashboardSummary: async () => {
    try {
      const dashboardSummaryData =
        await dashboardService.fetchDashboardSummary();

      set({
        summaryData: dashboardSummaryData,
      });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchDashboardSummary error:", { error, message });
    }
  },
}));

export default useDashboardStore;
