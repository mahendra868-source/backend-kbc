import express from "express";
import { createFarmer, getAllFarmers, getFarmerById, updateFarmer, deleteFarmer, getMyFarmers} from "../controllers/farmer.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";
import { allowAdminOrSalesOfficer } from "../middlewares/adminOrSalesOfficer.middleware.js";
import { checkFarmerStatus } from "../middlewares/farmerStatus.middleware.js";

const router = express.Router();

router.post("/create", upload.single("profileImage"), allowAdminOrSalesOfficer, createFarmer);
router.get("/getMyFarmer", protect, getMyFarmers);
router.get("/getAll", getAllFarmers);
router.get("/getOne/:id", checkFarmerStatus, getFarmerById);
router.put("/update/:id", upload.single("profileImage"), checkFarmerStatus, updateFarmer);
router.delete("/delete/:id", deleteFarmer);

export default router;
