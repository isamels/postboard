import express from "express";
import {
	createCommunity,
	deleteCommunity,
	getCommunities,
	getCommunityById,
	getCommunityParticipants,
	updateCommunity,
} from "../repositories/CommunityRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { name, description } = req.body;

	const insertResult = await createCommunity(name, description);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/:id/participants", async (req, res) => {
	const { id } = req.params;

	const participants = await getCommunityParticipants(id);

	return res.json(participants);
});

// TODO: get posts by community?

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const community = await getCommunityById(id);

	return res.json(community);
});

router.get("/", async (req, res) => {
	const communities = await getCommunities();

	return res.json(communities);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { description } = req.body;

	const updateResult = await updateCommunity(id, description);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteCommunity(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
