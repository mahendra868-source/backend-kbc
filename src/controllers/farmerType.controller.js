import FarmerType from "../models/farmerType.model.js";

export const createFarmerType = async (req, res) => {
    try {
        const { type, abovePurchase } = req.body;

        const existing = await FarmerType.findOne({ type });
        if (existing) {
            return res.status(400).json({ success: false, message: "Farmer type already exists" });
        }

        const farmerType = await FarmerType.create({ type, abovePurchase });
        res.status(201).json({ success: true, data: farmerType });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllFarmerTypes = async (req, res) => {
    try {
        const farmerTypes = await FarmerType.find().sort({ abovePurchase: 1 });
        res.status(200).json({ success: true, data: farmerTypes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateFarmerType = async (req, res) => {
    try {
        const { id } = req.params;
        const { type, abovePurchase, status } = req.body;

        const farmerType = await FarmerType.findByIdAndUpdate(
            id,
            { type, abovePurchase, status },
            { new: true, runValidators: true }
        );

        if (!farmerType) {
            return res.status(404).json({ success: false, message: "Farmer type not found" });
        }

        res.status(200).json({ success: true, data: farmerType });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteFarmerType = async (req, res) => {
    try {
        const { id } = req.params;
        const farmerType = await FarmerType.findByIdAndDelete(id);

        if (!farmerType) {
            return res.status(404).json({ success: false, message: "Farmer type not found" });
        }

        res.status(200).json({ success: true, message: "Farmer type deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
