import express from "express";
import {
	createMessage,
	getMessagesWithUser,
} from "../repositories/PrivateMessageRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { textContent, senderId, receiverId } = req.body;

	const insertResult = await createMessage(textContent, senderId, receiverId);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/", async (req, res) => {
	const { fromId, toId } = req.body;

	const privateMessages = await getMessagesWithUser(fromId, toId);

	return res.json(privateMessages);
});
