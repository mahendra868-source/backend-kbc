import express from "express";
import { createPayment, getAllPayments, getEmployeePayments } from "../controllers/payment.controller.js";

const router = express.Router();

router.post("/create", createPayment);
router.get("/all", getAllPayments);
router.get("/employee/:id", getEmployeePayments);

export default router;
