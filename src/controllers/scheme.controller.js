import Scheme from "../models/scheme.model.js";

export const createScheme = async (req, res) => {
    try {
        const scheme = await Scheme.create(req.body);
        res.status(201).json(scheme);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllSchemes = async (req, res) => {
    try {
        const schemes = await Scheme.find()
            .populate('product', 'productName') // Minimal fields
            .populate('sku', 'amount unit packing')
            .sort({ createdAt: -1 });
        res.status(200).json(schemes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteScheme = async (req, res) => {
    try {
        const { id } = req.params;
        await Scheme.findByIdAndDelete(id);
        res.status(200).json({ message: "Scheme deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
