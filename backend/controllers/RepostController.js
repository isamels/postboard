import express from "express";
import {
	createRepost,
	deleteRepost,
	getProjectedReposts,
	getRepostById,
	getReposts,
	getSelectedReposts,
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

// body: { columns: "col1. col2, ..."}
router.post("/projection", async (req, res) => {
    try {
        const { columns } = req.body;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedReposts(columnsArray);
        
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

        const result = await getSelectedReposts(query);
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