import { Payment } from "../models/payment.model.js";
import Order from "../models/order.model.js";

// Create a new payment
export const createPayment = async (req, res) => {
    try {
        const { orderId, employeeId, amount, method, remarks } = req.body;

        // Validate Order
        const order = await Order.findOne({ orderId: orderId });
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        const newPayment = new Payment({
            orderId,
            employeeId,
            amount,
            method,
            remarks,
            date: new Date()
        });

        await newPayment.save();

        // Update Order's paid amount
        const cleanAmount = parseFloat(amount) || 0;
        order.paidAmount = (order.paidAmount || 0) + cleanAmount;

        await order.save();

        res.status(201).json({
            success: true,
            message: "Payment recorded successfully",
            data: newPayment,
        });
    } catch (error) {
        console.error("Create Payment Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all payments (Admin)
export const getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get payments by Employee ID
export const getEmployeePayments = async (req, res) => {
    try {
        const { id } = req.params;
        const payments = await Payment.find({ employeeId: id }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
