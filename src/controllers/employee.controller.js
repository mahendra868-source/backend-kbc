import SalesOfficer from "../models/salesOfficer.model.js";

export const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await SalesOfficer.findById(id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: employee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const updateEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await SalesOfficer.findByIdAndUpdate(id, req.body, { new: true });

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: employee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const toggleEmployeeStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await SalesOfficer.findById(id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        employee.isActive = !employee.isActive;
        await employee.save();

        return res.status(200).json({
            success: true,
            message: `Employee ${employee.isActive ? 'activated' : 'deactivated'} successfully`,
            data: employee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
