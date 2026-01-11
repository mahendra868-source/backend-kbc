import mongoose from "mongoose";

const farmerTypeSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        abovePurchase: {
            type: Number,
            required: true,
            default: 0
        },
        status: {
            type: String,
            enum: ['Active', 'Inactive'],
            default: 'Active'
        }
    },
    { timestamps: true }
);

export default mongoose.model("FarmerType", farmerTypeSchema);
