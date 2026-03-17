import express from "express";
import {
	joinCommunity,
	leaveCommunity,
} from "../repositories/ParticipationController.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { accountId, communityId } = req.body;

	const insertResult = await joinCommunity(accountId, communityId);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/", async (req, res) => {
	const { accountId, communityId } = req.body;

	const deleteResult = await leaveCommunity(accountId, communityId);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
