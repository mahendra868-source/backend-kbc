import express from "express";
import {
  createDemo,
  updateDemoEndTime,
  getAllFarmersWithDemoCount,
  getFarmersDemoBySalesOfficer,
  getDemosByFarmer,
  getAllDemos
} from "../controllers/demo.controller.js";

const router = express.Router();

router.get("/all", getAllDemos);

router.post("/", createDemo);

router.put("/:demoId", updateDemoEndTime);

router.get("/count/farmers", getAllFarmersWithDemoCount);
router.get("/salesOfficerOrFarmer/:salesOfficerId", getFarmersDemoBySalesOfficer);
router.get("/farmer/:farmerId", getDemosByFarmer);

export default router;
