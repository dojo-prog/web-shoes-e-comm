import { Controller } from "../../types/handlers";
import * as analyticService from "./analytic.service";

export const getDashboardSummaryData: Controller = async (req, res, next) => {
  try {
    const dashboardSummaryData =
      await analyticService.getDashboardSummaryData();

    res.status(200).json({ success: true, dashboardSummaryData });
  } catch (error) {
    next(error);
  }
};
