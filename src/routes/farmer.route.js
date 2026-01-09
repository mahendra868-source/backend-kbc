import express from "express";
import { createFarmer, getAllFarmers, getFarmerById, updateFarmer, deleteFarmer, getMyFarmers} from "../controllers/farmer.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/create", upload.single("profileImage"), protect, createFarmer);
router.get("/getMyFarmer", protect, getMyFarmers);
router.get("/getAll", getAllFarmers);
router.get("/getOne/:id", getFarmerById);
router.put("/update/:id", upload.single("profileImage"), updateFarmer);
router.delete("/delete/:id", deleteFarmer);

export default router;
