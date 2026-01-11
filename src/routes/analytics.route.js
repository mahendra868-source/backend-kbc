import express from "express";
import {
    getEmployeeStats,
    getTopPerformers,
    getRecentJoiners,
    getHiringGrowth
} from "../controllers/analytics.controller.js";

const router = express.Router();

router.get("/employee-stats", getEmployeeStats);
router.get("/top-performers", getTopPerformers);
router.get("/recent-joiners", getRecentJoiners);
router.get("/hiring-growth", getHiringGrowth);

export default router;
