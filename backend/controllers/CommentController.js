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

// body: { columns: "col1. col2, ..."}
router.post("/projection", async (req, res) => {
    try {
        const { columns } = req.body;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedComments(columnsArray);
        
        if (!projectionResult.success)
            return res.status(400).json({ success: false, error: projectionResult.error });
        
        return res.json(projectionResult);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
});

// body: { "query": {"logic": null, "column": "testing", "value": "test"}}
router.post("/selection", async (req, res) => {
    try {
        const { query } = req.body;

        if (!query)
            return res.status(400).json({ success: false, message: "no selection query provided" });

        const result = await getSelectedComments(query);
        if (result.success) {
            return res.json(result.data);
        } else {
            return res.status(500).json({ success: false, error: result.error });
        }
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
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