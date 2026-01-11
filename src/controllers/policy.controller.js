import Policy from "../models/policy.model.js";

export const getPolicy = async (req, res) => {
    try {
        const { type } = req.params;
        let policy = await Policy.findOne({ type });

        if (!policy) {
            return res.status(200).json({ success: true, data: {} });
        }

        return res.status(200).json({ success: true, data: policy.settings });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const updatePolicy = async (req, res) => {
    try {
        const { type } = req.params;
        const { settings } = req.body;

        const policy = await Policy.findOneAndUpdate(
            { type },
            { settings },
            { new: true, upsert: true }
        );

        return res.status(200).json({ success: true, message: "Policy updated", data: policy.settings });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
