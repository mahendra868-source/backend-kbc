import express from "express";
import { createLeave, getAllLeaves, updateLeaveStatus, deleteLeave } from "../controllers/leave.controller.js";

const router = express.Router();

router.post("/create", createLeave);
router.get("/all", getAllLeaves);
router.put("/update/:id", updateLeaveStatus);
router.delete("/delete/:id", deleteLeave);

export default router;
