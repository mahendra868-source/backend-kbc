import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    handler: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOfficer",
        required: true,
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "SalesOfficer"
    }],
    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }
}, { timestamps: true });

export default mongoose.model("Team", teamSchema);
