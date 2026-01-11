import express from "express";
import { createTeam, getAllTeams, getTeamById, updateTeam, deleteTeam, addMember, removeMember } from "../controllers/team.controller.js";

const router = express.Router();

router.post("/create", createTeam);
router.get("/all", getAllTeams);
router.get("/:id", getTeamById);
router.put("/update/:id", updateTeam);
router.delete("/delete/:id", deleteTeam);
router.post("/add-member", addMember);
router.post("/remove-member", removeMember);

export default router;
