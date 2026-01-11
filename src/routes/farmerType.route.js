import express from "express";
import {
    createFarmerType,
    getAllFarmerTypes,
    updateFarmerType,
    deleteFarmerType
} from "../controllers/farmerType.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/all", getAllFarmerTypes);
router.post("/create", createFarmerType);
router.put("/update/:id", updateFarmerType);
router.delete("/delete/:id", deleteFarmerType);

export default router;
