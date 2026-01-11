import express from "express";
import {
    getEmployeeStock,
    getGodownStock,
    createStock,
    updateStock,
    createStockRequest,
    getStockRequests,
    getInwardShipments,
    createInwardShipment,
    confirmShipment
} from "../controllers/stock.controller.js";

const router = express.Router();

router.get("/employee/:employeeId", getEmployeeStock);
router.get("/godown/:godownId", getGodownStock);
router.post("/create", createStock);
router.put("/update/:id", updateStock);
router.post("/request/create", createStockRequest);
router.get("/requests", getStockRequests);
router.get("/requests/:employeeId", getStockRequests);
router.get("/shipments", getInwardShipments);
router.get("/shipments/:employeeId", getInwardShipments);
router.post("/shipment/create", createInwardShipment);
router.patch("/shipment/confirm/:id", confirmShipment);

export default router;
