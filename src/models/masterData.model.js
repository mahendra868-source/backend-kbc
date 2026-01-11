import mongoose from "mongoose";

const masterDataSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        enum: ['crop', 'fungus', 'insect', 'weed', 'technical'],
        lowercase: true
    },
    status: {
        type: String,
        enum: ['Active', 'Inactive'],
        default: 'Active'
    },
    image: String,
    cropDays: Number,
    fungas: [String],
    weeds: [String],
    insect: [String],
    description: String,
    crop: [String],
    warnings: String
}, { timestamps: true });

// Ensure name is unique per category type
masterDataSchema.index({ name: 1, type: 1 }, { unique: true });

export default mongoose.model("MasterData", masterDataSchema);
