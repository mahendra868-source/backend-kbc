import express from "express";
import {
    getAllDesignations,
    createDesignation,
    updateDesignation,
    deleteDesignation,
    getDesignationHierarchy
} from "../controllers/designation.controller.js";

const router = express.Router();

router.get("/all", getAllDesignations);
router.post("/create", createDesignation);
router.put("/update/:id", updateDesignation);
router.delete("/delete/:id", deleteDesignation);
router.get("/hierarchy", getDesignationHierarchy);

export default router;
