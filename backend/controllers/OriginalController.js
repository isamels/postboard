import express from "express";
import {
	createOriginal,
	deleteOriginal,
	getOriginalById,
	getOriginals,
	getProjectedOriginals,
	getSelectedOriginals,
	updateOriginal,
  getTopPosters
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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedOriginals(columnsArray);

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

        const result = await getSelectedOriginals(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.get("/leaderboard", async (req, res) => {
	const result = await getTopPosters();

	return res.json(result);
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