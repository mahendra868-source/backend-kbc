import { Attendance } from "../models/attendance.model.js";

// Check In (Create Attendance)
export const checkIn = async (req, res) => {
    try {
        const { employeeId, location, remarks } = req.body;

        // Check if already checked in today
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const existing = await Attendance.findOne({
            employeeId,
            date: {
                $gte: today,
                $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
            }
        });

        if (existing) {
            return res.status(400).json({ success: false, message: "Already checked in today" });
        }

        const checkInTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });

        const newAttendance = new Attendance({
            employeeId,
            checkInTime,
            location,
            remarks,
            date: new Date()
        });

        await newAttendance.save();

        res.status(201).json({
            success: true,
            message: "Checked in successfully",
            data: newAttendance,
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Check Out (Update Attendance)
export const checkOut = async (req, res) => {
    try {
        const { employeeId } = req.body;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const attendance = await Attendance.findOne({
            employeeId,
            date: {
                $gte: today,
                $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
            }
        });

        if (!attendance) {
            return res.status(404).json({ success: false, message: "No check-in record found for today" });
        }

        if (attendance.checkOutTime) {
            return res.status(400).json({ success: false, message: "Already checked out today" });
        }

        attendance.checkOutTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
        await attendance.save();

        res.status(200).json({
            success: true,
            message: "Checked out successfully",
            data: attendance,
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Employee Attendance History
export const getEmployeeAttendance = async (req, res) => {
    try {
        const { id } = req.params;
        const history = await Attendance.find({ employeeId: id }).sort({ date: -1 });
        res.status(200).json({ success: true, data: history });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Attendance (Admin/Manager)
export const getAllAttendance = async (req, res) => {
    try {
        const history = await Attendance.find().sort({ date: -1 });
        res.status(200).json({ success: true, data: history });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}
