import express from "express";
import { getPolicy, updatePolicy } from "../controllers/policy.controller.js";

const router = express.Router();

router.get("/:type", getPolicy);
router.post("/:type", updatePolicy);

export default router;
