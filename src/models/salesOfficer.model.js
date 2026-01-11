import mongoose from "mongoose";

const salesOfficerSchema = new mongoose.Schema(
    {
        image: {
            url: String,
            public_id: String
        },

        name: { type: String, required: true },

        designation: { type: String, required: true },

        mobileNo: {
            type: String,
            required: true,
            unique: true,
            match: /^[6-9]\d{9}$/
        },

        whatsappNo: {
            type: String,
            required: true
        },

        mailId: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        gender: {
            type: String,
            enum: ["Male", "Female", "Other"]
        },

        location: {
            pincode: String,
            state: String,
            district: String,
            tehsil: String,
            city: String,
            fullAddress: String
        },

        adharNo: { type: String, unique: true },
        panNo: { type: String, unique: true },

        accountNo: String,
        ifscCode: String,
        upiId: String,

        password: {
            type: String,
            required: true,
            select: false
        },
        resetOtp: String,
        resetOtpExpire: Date,

        reportingManager: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SalesOfficer"
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

export default mongoose.model("SalesOfficer", salesOfficerSchema);
