import express from "express";
import { createCategory, getAllCategory, deleteCategory } from "../controllers/categories.controller.js";

const router = express.Router();

router.get("/getCategories", getAllCategory)
router.post("/create", createCategory)
router.delete("/delete/:id", deleteCategory)

export default router;