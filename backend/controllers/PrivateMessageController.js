import express from "express";
import {
	createMessage,
	getMessagesWithUser,
    getProjectedPrivateMessages,
    getSelectedPrivateMessages,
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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedPrivateMessages(columnsArray);

        return res.json(projectionResult);
    } catch (err) {
      if (err.message === "invalid columns to project")
        return res.status(400).json({ error: err.message });

      return res.status(500).json({ error: err.message });
    }
});

// query: { "query": {"logic": null, "column": "testing", "value": "test"}}
router.post("/selection", async (req, res) => {
    try {
        const query = JSON.parse(req.query.query);

        if (!query)
            return res.status(400).json({ error: "no selection query provided" });

        const result = await getSelectedPrivateMessages(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.get("/", async (req, res) => {
	const { fromId, toId } = req.body;

	const privateMessages = await getMessagesWithUser(fromId, toId);

	return res.json(privateMessages);
});