import express from "express";
import { createScheme, getAllSchemes, deleteScheme } from "../controllers/scheme.controller.js";

const router = express.Router();

router.post("/create", createScheme);
router.get("/getAll", getAllSchemes);
router.delete("/delete/:id", deleteScheme);

export default router;
