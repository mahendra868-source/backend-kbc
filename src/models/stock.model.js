import mongoose from "mongoose";

const stockSchema = new mongoose.Schema(
    {
        employeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer"
        },
        godownId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Godown"
        },
        product: {
            type: String,
            required: true
        },
        sku: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        },
        quantity: {
            type: Number,
            required: true,
            default: 0
        },
        unit: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["Available", "Expired", "Damaged", "Finish"],
            default: "Available"
        }
    },
    { timestamps: true }
);

const stockRequestSchema = new mongoose.Schema(
    {
        employeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer",
            required: true
        },
        product: {
            type: String,
            required: true
        },
        quantity: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

const inwardShipmentSchema = new mongoose.Schema(
    {
        employeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer"
        },
        product: {
            type: String,
            required: true
        },
        quantity: {
            type: String,
            required: true
        },
        from: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ["In Transit", "Delivered", "Pending"],
            default: "In Transit"
        }
    },
    { timestamps: true }
);

export const Stock = mongoose.model("Stock", stockSchema);
export const StockRequest = mongoose.model("StockRequest", stockRequestSchema);
export const InwardShipment = mongoose.model("InwardShipment", inwardShipmentSchema);
