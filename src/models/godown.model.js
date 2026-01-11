import mongoose from "mongoose";

const godownSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        type: {
            type: String,
            enum: ["Main", "Sub"],
            default: "Sub"
        },
        managerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer",
            default: null
        },
        managerName: {
            type: String,
            default: ""
        },
        address: {
            type: String,
            required: true
        },
        capacity: {
            type: String,
            default: "N/A"
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active"
        },
        stockCount: {
            type: Number,
            default: 0
        }
    },
    { timestamps: true }
);

export default mongoose.model("Godown", godownSchema);
