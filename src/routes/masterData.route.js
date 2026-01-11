import express from "express";
import {
    createMasterData,
    getAllMasterData,
    deleteMasterData,
    updateMasterData
} from "../controllers/masterData.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/:type", getAllMasterData);
router.post("/:type", upload.single('image'), createMasterData);
router.put("/:id", upload.single('image'), updateMasterData);
router.delete("/:id", deleteMasterData);

export default router;
