import express from "express";
import { getEmployeeById, updateEmployeeById, toggleEmployeeStatus } from "../controllers/employee.controller.js";

const router = express.Router();

router.get("/:id", getEmployeeById);
router.put("/:id", updateEmployeeById);
router.patch("/:id/toggle-status", toggleEmployeeStatus);

export default router;
