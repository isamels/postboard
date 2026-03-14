import express from "express";
import {
	addToCuration,
	removeFromCuration,
} from "../repositories/CurationItemRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { curationId, keyboardId } = req.body;

	const insertResult = await addToCuration(curationId, keyboardId);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/", async (req, res) => {
	const { curationId, keyboardId } = req.body;

	const deleteResult = await removeFromCuration(curationId, keyboardId);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
