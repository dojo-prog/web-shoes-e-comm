import { create } from "zustand";
import type { AnalyticState } from "../types/analytic.types";
import getErrorMessage from "../../../utils/error-handler";
import * as analyticService from "../service/analytic.service";

const useAnalyticStore = create<AnalyticState>((set, get) => ({
  summaryData: {
    total_sales: 0,
    active_products: 0,
    total_orders: 0,
    active_users: 0,
  },

  fetchDashboardSummary: async () => {
    try {
      const dashboardSummaryData =
        await analyticService.fetchDashboardSummary();

      set({
        summaryData: dashboardSummaryData,
      });
    } catch (error) {
      const message = getErrorMessage(error);

      console.error("fetchDashboardSummary error:", { error, message });
    }
  },
}));

export default useAnalyticStore;
