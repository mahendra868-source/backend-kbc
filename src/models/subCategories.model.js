import mongoose from "mongoose";

const subCategorySchema = new mongoose.Schema(
    {
        subCategorie: {
            type: String,
            require: true
        },
        categorie: {
            type: String,
            require: true
        },
        status: {
            type: String,
            enum: ["Pending", "Active", "Expire"],
            default: "Active"
        },
        image: {
            url: {
                type: String,
                required: true
            },
            public_id: {
                type: String,
                required: true
            }
        }
    }
)

export default mongoose.model("subCategory", subCategorySchema);
