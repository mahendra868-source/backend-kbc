import mongoose from "mongoose";

const schemeSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },
        sku: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Sku",
            required: true
        },
        purchaseCount: {
            type: Number,
            required: true
        },
        freeCount: {
            type: Number,
            required: true
        },
        startTime: {
            type: Date,
            required: true
        },
        endTime: {
            type: Date,
            required: true
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active"
        }
    },
    { timestamps: true }
);

export default mongoose.model("Scheme", schemeSchema);
