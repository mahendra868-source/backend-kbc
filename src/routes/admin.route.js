import express from "express";
import { 
  loginAdmin, 
  getProfile, 
  forgotPassword, 
  resetPassword 
} from "../controllers/admin.controller.js";
import { protect } from "../middlewares/adminAuth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/me", protect, getProfile);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

export default router;
