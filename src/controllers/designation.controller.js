import Designation from "../models/designation.model.js";

export const getAllDesignations = async (req, res) => {
    try {
        const designations = await Designation.find().sort({ level: 1 });
        return res.status(200).json({
            success: true,
            data: designations
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const createDesignation = async (req, res) => {
    try {
        const { name, level } = req.body;

        const existingLevel = await Designation.findOne({ level });
        if (existingLevel) {
            await Designation.updateMany(
                { level: { $gte: level } },
                { $inc: { level: 1 } }
            );
        }

        const designation = await Designation.create({ name, level });

        return res.status(201).json({
            success: true,
            message: "Designation created successfully",
            data: designation
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateDesignation = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, level } = req.body;

        const designation = await Designation.findById(id);
        if (!designation) {
            return res.status(404).json({
                success: false,
                message: "Designation not found"
            });
        }

        const oldLevel = designation.level;

        if (oldLevel !== level) {
            await Designation.updateMany(
                { _id: { $ne: id } },
                []
            );

            if (level < oldLevel) {
                await Designation.updateMany(
                    { _id: { $ne: id }, level: { $gte: level, $lt: oldLevel } },
                    { $inc: { level: 1 } }
                );
            } else {
                await Designation.updateMany(
                    { _id: { $ne: id }, level: { $gt: oldLevel, $lte: level } },
                    { $inc: { level: -1 } }
                );
            }
        }

        designation.name = name;
        designation.level = level;
        await designation.save();

        return res.status(200).json({
            success: true,
            message: "Designation updated successfully",
            data: designation
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const deleteDesignation = async (req, res) => {
    try {
        const { id } = req.params;
        const designation = await Designation.findById(id);

        if (!designation) {
            return res.status(404).json({
                success: false,
                message: "Designation not found"
            });
        }

        const deletedLevel = designation.level;
        await Designation.findByIdAndDelete(id);

        await Designation.updateMany(
            { level: { $gt: deletedLevel } },
            { $inc: { level: -1 } }
        );

        return res.status(200).json({
            success: true,
            message: "Designation deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getDesignationHierarchy = async (req, res) => {
    try {
        const designations = await Designation.find().sort({ level: 1 });
        return res.status(200).json({
            success: true,
            data: designations
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
