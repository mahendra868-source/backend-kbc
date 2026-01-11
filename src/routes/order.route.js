import express from "express";
import { cancelOrderAndRestoreCart, createOrder, getOrderByOrderId, getOrdersByFarmer, updateOrderStatus, getAllOrders, addPaymentToOrder } from "../controllers/order.controller.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/allOrders", getAllOrders);
router.get("/:orderId", getOrderByOrderId);
router.get("/farmer/:farmerId", getOrdersByFarmer);
router.patch("/status/:orderId", updateOrderStatus);
router.post("/cancel/:orderId", cancelOrderAndRestoreCart);
router.post("/payment/:orderId", addPaymentToOrder);

export default router;
