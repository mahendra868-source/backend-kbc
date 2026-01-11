import express from "express";
import { checkIn, checkOut, getEmployeeAttendance, getAllAttendance } from "../controllers/attendance.controller.js";

const router = express.Router();

router.post("/check-in", checkIn);
router.post("/check-out", checkOut);
router.get("/employee/:id", getEmployeeAttendance);
router.get("/all", getAllAttendance);

export default router;
