import express from "express";
import { createVisit, updateVisitEndTime, getAllFarmersWithVisitCount, getFarmersVisitedBySalesOfficer, getVisitsByFarmer, getAllVisits } from "../controllers/visit.controller.js";

const router = express.Router();

router.get("/all", getAllVisits);

router.post("/", createVisit);


router.put("/:visitId", updateVisitEndTime);


router.get("/farmers/visit-count", getAllFarmersWithVisitCount);

router.get("/salesOfficerORFarmer/:salesOfficerId", getFarmersVisitedBySalesOfficer);

router.get("/farmer/:farmerId", getVisitsByFarmer);

export default router;
