import mongoose from "mongoose";

const categorieSchema = new mongoose.Schema(
    {
        categorie: {
            type: String,
            require: true
        },
         status: {
            type: String,
            enum: ["Pending", "Active", "Expire"],
            default: "Active"
        }
    },
    { timestamps: true }
);


export default mongoose.model("categorie", categorieSchema);
