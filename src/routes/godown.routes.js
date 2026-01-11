import express from "express";
import {
    createGodown,
    getAllGodowns,
    getGodownById,
    updateGodown,
    deleteGodown
} from "../controllers/godown.controller.js";

const router = express.Router();

router.post("/create", createGodown);
router.get("/all", getAllGodowns);
router.get("/:id", getGodownById);
router.put("/update/:id", updateGodown);
router.delete("/delete/:id", deleteGodown);

export default router;
