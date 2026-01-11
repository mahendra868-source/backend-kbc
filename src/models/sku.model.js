import mongoose from "mongoose";

const skuSchema = new mongoose.Schema(
    {
        amount: {
            type: Number,
            required: true
        },
        unit: {
            type: String,
            required: true
        },
        packing: {
            type: String,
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

export default mongoose.model("Sku", skuSchema);
