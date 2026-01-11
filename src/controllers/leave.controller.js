import Leave from "../models/leave.model.js";

export const createLeave = async (req, res) => {
    try {
        const { employeeId, startDate, endDate, type, reason } = req.body;

        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        const leave = new Leave({
            employee: employeeId,
            startDate,
            endDate,
            type,
            reason,
            daysCount: diffDays
        });
        await leave.save();
        res.status(201).json({ success: true, data: leave });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find().populate("employee", "name employeeId designation image mobileNo").sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: leaves });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateLeaveStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const leave = await Leave.findByIdAndUpdate(id, { status }, { new: true });
        res.status(200).json({ success: true, data: leave });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteLeave = async (req, res) => {
    try {
        const { id } = req.params;
        await Leave.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Leave deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
