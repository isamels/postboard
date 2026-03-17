import express from "express";
import {
	createRepost,
	deleteRepost,
	getRepostById,
	getReposts,
	updateRepost,
} from "../repositories/RepostRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { title, accountId, communityId, originalPostId } = req.body;

	const insertResult = await createRepost(
		title,
		accountId,
		communityId,
		originalPostId
	);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const repost = await getRepostById(id);

	return res.json(repost);
});

router.get("/", async (req, res) => {
	const reposts = await getReposts();

	return res.json(reposts);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { title } = req.body;

	const updateResult = await updateRepost(id, title);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteRepost(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
