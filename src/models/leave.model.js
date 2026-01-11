import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOfficer",
        required: true
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    type: {
        type: String,
        enum: ["Sick Leave", "Personal", "Professional", "Casual", "Emergency", "Other"],
        default: "Personal"
    },
    reason: { type: String, required: true },
    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    },
    daysCount: { type: Number }
}, { timestamps: true });

export default mongoose.model("Leave", leaveSchema);
