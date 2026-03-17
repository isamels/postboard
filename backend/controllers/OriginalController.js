import express from "express";
import {
	createOriginal,
	deleteOriginal,
	getOriginalById,
	getOriginals,
	updateOriginal,
} from "../repositories/OriginalRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { title, accountId, communityId, textBody, media } = req.body;

	const insertResult = await createOriginal(
		title,
		accountId,
		communityId,
		textBody,
		media
	);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const original = await getOriginalById(id);

	return res.json(original);
});

router.get("/", async (req, res) => {
	const originals = await getOriginals();

	return res.json(originals);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { title, textBody, media } = req.body;

	const updateResult = await updateOriginal(id, title, textBody, media);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteOriginal(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
