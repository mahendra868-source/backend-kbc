import Team from "../models/team.model.js";
import SalesOfficer from "../models/salesOfficer.model.js";

export const createTeam = async (req, res) => {
    try {
        const { name, handler, status } = req.body;

        // Check if handler exists
        const handlerExists = await SalesOfficer.findById(handler);
        if (!handlerExists) {
            return res.status(404).json({ success: false, message: "Handler not found" });
        }

        const team = await Team.create({ name, handler, status });

        return res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: team
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const getAllTeams = async (req, res) => {
    try {
        const teams = await Team.find()
            .populate("handler", "name designation mobileNo mailId")
            .populate("members", "name designation mobileNo");

        return res.status(200).json({
            success: true,
            data: teams
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const getTeamById = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id)
            .populate("handler", "name designation mobileNo image")
            .populate("members", "name designation mobileNo image location reportingManager");

        if (!team) {
            return res.status(404).json({ success: false, message: "Team not found" });
        }

        return res.status(200).json({
            success: true,
            data: team
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const updateTeam = async (req, res) => {
    try {
        const team = await Team.findByIdAndUpdate(req.params.id, req.body, { new: true })
            .populate("handler", "name designation");

        return res.status(200).json({
            success: true,
            message: "Team updated",
            data: team
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const deleteTeam = async (req, res) => {
    try {
        await Team.findByIdAndDelete(req.params.id);
        return res.status(200).json({ success: true, message: "Team deleted" });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const addMember = async (req, res) => {
    try {
        const { teamId, employeeId } = req.body;
        const team = await Team.findById(teamId);
        if (!team) return res.status(404).json({ success: false, message: "Team not found" });

        if (!team.members.includes(employeeId)) {
            team.members.push(employeeId);
            await team.save();
        }

        return res.status(200).json({ success: true, message: "Member added", data: team });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const removeMember = async (req, res) => {
    try {
        const { teamId, employeeId } = req.body;
        const team = await Team.findById(teamId);
        if (!team) return res.status(404).json({ success: false, message: "Team not found" });

        team.members = team.members.filter(id => id.toString() !== employeeId);
        await team.save();

        return res.status(200).json({ success: true, message: "Member removed", data: team });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
}
