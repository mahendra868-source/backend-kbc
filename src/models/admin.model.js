import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
    {
        name: { 
            type: String, 
            required: true 
        },
        mailId: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        mobileNo: {
            type: String,
            required: true,
            unique: true,
            match: /^[6-9]\d{9}$/
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        resetOtp: String,
        resetOtpExpire: Date,
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

export default mongoose.model("Admin", adminSchema);
