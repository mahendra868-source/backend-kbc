import mongoose from "mongoose";

const designationSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true
        },
        level: {
            type: Number,
            required: true,
            unique: true
        },
        permissions: [{
            type: String
        }]
    },
    { timestamps: true }
);

export default mongoose.model("Designation", designationSchema);
