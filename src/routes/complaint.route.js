import express from "express"
import { getAllComplaintsForAdmin, createComplaint, getComplaintsForSalesOfficer, updateComplaint } from "../controllers/Complaint.controller.js"
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();
router.get("/all", getAllComplaintsForAdmin);
router.get("/sales-officer", protect , getComplaintsForSalesOfficer),
router.post("/create", createComplaint),
router.put("/update/:complaintId", protect , updateComplaint)

export default router;