import express from "express";
import {
	createCuration,
	deleteCuration,
	getCurationById,
	getCurationItems,
	getCurations,
	getProjectedCurations,
	getSelectedCurations,
	updateCuration,
} from "../repositories/CurationRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { title, description, accountId } = req.body;

	const insertResult = await createCuration(title, description, accountId);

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
        const projectionResult = await getProjectedCurations(columnsArray);
        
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

        const result = await getSelectedCurations(query);
        if (result.success) {
            return res.json(result.data);
        } else {
            return res.status(500).json({ success: false, error: result.error });
        }
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
});

router.get("/:id/curation-items", async (req, res) => {
	const { id } = req.params;

	const curationItems = await getCurationItems(id);

	return res.json(curationItems);
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const community = await getCurationById(id);

	return res.json(community);
});

router.get("/", async (req, res) => {
	const communities = await getCurations();

	return res.json(communities);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { title, description } = req.body;

	const updateResult = await updateCuration(id, title, description);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteCuration(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});