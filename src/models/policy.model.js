import mongoose from "mongoose";

const policySchema = new mongoose.Schema({
    type: {
        type: String, // e.g., 'Payroll'
        required: true,
        unique: true
    },
    settings: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
}, { timestamps: true });

export default mongoose.model("Policy", policySchema);
