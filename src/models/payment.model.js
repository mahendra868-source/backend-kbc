import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            required: true,
            ref: "Order", // Assuming you have an Order model 
        },
        employeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer",
            required: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        method: {
            type: String,
            enum: ["Cash", "Online", "Cheque", "Bank Transfer"],
            default: "Cash",
        },
        status: {
            type: String,
            enum: ["Pending", "Completed", "Failed"],
            default: "Completed",
        },
        remarks: {
            type: String,
        },
    },
    { timestamps: true }
);

export const Payment = mongoose.model("Payment", paymentSchema);
