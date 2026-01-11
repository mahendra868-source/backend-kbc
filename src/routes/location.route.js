import express from "express";
import { toggleLocationStatus } from "../controllers/location.controller.js";
import { protect } from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.post("/toggle-status", protect, toggleLocationStatus);

export default router;
