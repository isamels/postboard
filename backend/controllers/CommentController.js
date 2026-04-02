import express from "express";
import {
	createComment,
	deleteComment,
	getCommentById,
	getComments,
	updateComment,
    getProjectedComments,
    getSelectedComments,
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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedComments(columnsArray);
        
        return res.json(projectionResult);
    } catch (err) {
      if (err.message === "invalid columns to project")
        return res.status(400).json({ error: err.message });

      return res.status(500).json({ error: err.message });
    }
});

// query: { "query": {"logic": null, "column": "testing", "value": "test"}}
router.get("/selection", async (req, res) => {
    try {
        const query = JSON.parse(req.query.query);

        if (!query)
            return res.status(400).json({ error: "no selection query provided" });

        const result = await getSelectedComments(query);
        
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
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