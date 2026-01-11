import MasterData from "../models/masterData.model.js";

export const createMasterData = async (req, res) => {
    try {
        const { type } = req.params;
        const bodyData = { ...req.body };

        if (req.file) {
            bodyData.image = req.file.path;
        }

        ['fungas', 'weeds', 'insect', 'crop'].forEach(field => {
            if (typeof bodyData[field] === 'string') {
                try {
                    bodyData[field] = JSON.parse(bodyData[field]);
                } catch (e) { }
            }
        });

        const newData = new MasterData({
            ...bodyData,
            type: type.toLowerCase()
        });

        await newData.save();
        res.status(201).json({ success: true, data: newData });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: "This entry already exists." });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllMasterData = async (req, res) => {
    try {
        const { type } = req.params;
        const data = await MasterData.find({ type: type.toLowerCase() }).sort({ name: 1 });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteMasterData = async (req, res) => {
    try {
        const { id } = req.params;
        await MasterData.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateMasterData = async (req, res) => {
    try {
        const { id } = req.params;
        const bodyData = { ...req.body };

        if (req.file) {
            bodyData.image = req.file.path;
        }

        ['fungas', 'weeds', 'insect', 'crop'].forEach(field => {
            if (typeof bodyData[field] === 'string') {
                try {
                    bodyData[field] = JSON.parse(bodyData[field]);
                } catch (e) { }
            }
        });

        const updated = await MasterData.findByIdAndUpdate(
            id,
            bodyData,
            { new: true }
        );

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
