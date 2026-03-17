import express from "express";
import {
	createCuration,
	deleteCuration,
	getCurationById,
	getCurationItems,
	getCurations,
	updateCuration,
} from "../repositories/CurationRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { title, description, accountId } = req.body;

	const insertResult = await createCuration(title, description, accountId);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/:id/curation-items", async (req, res) => {
	const { id } = req.params;

	const curationItems = await getCurationItems(id);

	return res.json(curationItems);
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const community = await getCurationById(id);

	return res.json(community);
});

router.get("/", async (req, res) => {
	const communities = await getCurations();

	return res.json(communities);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { title, description } = req.body;

	const updateResult = await updateCuration(id, title, description);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteCuration(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
