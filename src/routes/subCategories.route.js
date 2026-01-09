import express from "express"
import { createSubCategories, getAllSubCategories,deleteSubCategories } from "../controllers/subCategories.controller.js"
import upload from "../middlewares/upload.middleware.js";


const router = express.Router();
router.get("/getAll", getAllSubCategories)
router.post("/create", upload.single("image") ,createSubCategories)
router.delete("/delete/:id", deleteSubCategories)

export default router;