import express from "express";
import {
	createComment,
	deleteComment,
	getCommentById,
	getComments,
	updateComment,
} from "../repositories/CommentRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { textBody, accountId, postId } = req.body;

	const insertResult = await createComment(textBody, accountId, postId);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const comment = await getCommentById(id);

	return res.json(comment);
});

router.get("/", async (req, res) => {
	const comments = await getComments();

	return res.json(comments);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { textBody } = req.body;

	const updateResult = await updateComment(id, textBody);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteComment(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
