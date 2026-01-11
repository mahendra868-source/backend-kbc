import Godown from "../models/godown.model.js";
import SalesOfficer from "../models/salesOfficer.model.js";

// Create Godown
export const createGodown = async (req, res) => {
    try {
        const { name, type, managerId, address, capacity } = req.body;

        let managerName = "";
        if (managerId) {
            const manager = await SalesOfficer.findById(managerId);
            if (manager) {
                managerName = manager.name;
            }
        }

        const godown = await Godown.create({
            name,
            type,
            managerId,
            managerName,
            address,
            capacity
        });

        res.status(201).json({
            success: true,
            data: godown,
            message: "Godown created successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Godowns
export const getAllGodowns = async (req, res) => {
    try {
        const godowns = await Godown.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: godowns });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Godown By ID
export const getGodownById = async (req, res) => {
    try {
        const { id } = req.params;
        const godown = await Godown.findById(id);
        if (!godown) {
            return res.status(404).json({ success: false, message: "Godown not found" });
        }
        res.status(200).json({ success: true, data: godown });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Godown
export const updateGodown = async (req, res) => {
    try {
        const { id } = req.params;

        if (req.body.managerId) {
            const manager = await SalesOfficer.findById(req.body.managerId);
            if (manager) {
                req.body.managerName = manager.name;
            }
        }

        const godown = await Godown.findByIdAndUpdate(id, req.body, { new: true });

        if (!godown) {
            return res.status(404).json({ success: false, message: "Godown not found" });
        }

        res.status(200).json({ success: true, data: godown });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Godown
export const deleteGodown = async (req, res) => {
    try {
        const { id } = req.params;
        const godown = await Godown.findByIdAndDelete(id);
        if (!godown) {
            return res.status(404).json({ success: false, message: "Godown not found" });
        }
        res.status(200).json({ success: true, message: "Godown deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
