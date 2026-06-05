import axios from "../../../lib/axios";
import type { DashboardSummary } from "../types/dashboard.types";

export const fetchDashboardSummary = async (): Promise<DashboardSummary> => {
  const productsRes = await axios.post("/products/admin/count", {
    status: "active",
  });

  return {
    totalSales: 0,
    activeProducts: productsRes.data.count ?? 0,
    totalOrders: 0,
    activeUsers: 0,
  };
};
