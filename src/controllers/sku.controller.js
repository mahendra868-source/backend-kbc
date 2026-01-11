import Sku from "../models/sku.model.js";

export const createSku = async (req, res) => {
    try {
        const { amount, unit, packing } = req.body;
        // Check if exists?
        const existing = await Sku.findOne({ amount, unit, packing });
        if (existing) {
            return res.status(400).json({ message: "SKU combination already exists" });
        }

        const newSku = await Sku.create({ amount, unit, packing });
        res.status(201).json(newSku);
    } catch (error) {
        console.error("Create SKU Error:", error);
        res.status(500).json({ message: error.message });
    }
};

export const getAllSkus = async (req, res) => {
    try {
        const skus = await Sku.find().sort({ createdAt: -1 });
        res.status(200).json(skus);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSku = async (req, res) => {
    try {
        const { id } = req.params;
        await Sku.findByIdAndDelete(id);
        res.status(200).json({ message: "SKU deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
