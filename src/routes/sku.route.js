import express from "express";
import { createSku, getAllSkus, deleteSku } from "../controllers/sku.controller.js";

const router = express.Router();

router.post("/create", createSku);
router.get("/getAll", getAllSkus);
router.delete("/delete/:id", deleteSku);

export default router;
