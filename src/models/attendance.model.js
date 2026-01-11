import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
    {
        employeeId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer",
            required: true,
        },
        date: {
            type: Date,
            required: true,
            default: Date.now
        },
        status: {
            type: String,
            enum: ["Present", "Absent", "Half Day", "Leave"],
            default: "Present",
        },
        checkInTime: {
            type: String, // Storing as string strictly for simple UI display (e.g. "09:30 AM")
        },
        checkOutTime: {
            type: String,
        },
        location: {
            latitude: Number,
            longitude: Number,
            address: String
        },
        remarks: {
            type: String,
        }
    },
    { timestamps: true }
);

// Prevent duplicate attendance for same employee on same day
attendanceSchema.index({ employeeId: 1, date: 1 }, { unique: true });

export const Attendance = mongoose.model("Attendance", attendanceSchema);
