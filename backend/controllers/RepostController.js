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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedReposts(columnsArray);

        return res.json(projectionResult);
    } catch (err) {
      if (err.message === "invalid columns to project")
        return res.status(400).json({ error: err.message });

      return res.status(500).json({ error: err.message });
    }
});

// queru: { "query": {"logic": null, "column": "testing", "value": "test"}}
router.get("/selection", async (req, res) => {
    try {
        const query = JSON.parse(req.query.query);

        if (!query)
            return res.status(400).json({ error: "no selection query provided" });

        const result = await getSelectedReposts(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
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