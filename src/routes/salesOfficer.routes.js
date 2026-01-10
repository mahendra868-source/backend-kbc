import express from "express";
import {  registerSalesOfficer,  loginSalesOfficer,  getProfile,  updateSalesOfficer,  deleteSalesOfficer,forgotPassword, resetPassword , getAllSalesOfficer} from "../controllers/salesOfficer.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();
router.get("/getAll",getAllSalesOfficer);
router.post("/register", upload.single("image"), registerSalesOfficer);
router.post("/login", loginSalesOfficer);
router.get("/me", protect, getProfile);
router.put("/update", updateSalesOfficer);
router.delete("/me", protect, deleteSalesOfficer);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

 
export default router;
