import express from "express";
import { adminRoute, protectRoute } from "../../middlewares/auth.middleware";
import { getDashboardSummaryData } from "./analytic.controller";

const router = express.Router();

router.use(protectRoute);
router.use(adminRoute);

router.get("/dashboard/summary", getDashboardSummaryData);

export default router;
