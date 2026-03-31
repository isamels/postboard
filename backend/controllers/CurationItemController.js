import express from "express";
import {
	addToCuration,
	getProjectedCurationItems,
	getSelectedCurationItems,
	removeFromCuration,
} from "../repositories/CurationItemRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { curationId, keyboardId } = req.body;

	const insertResult = await addToCuration(curationId, keyboardId);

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
        const projectionResult = await getProjectedCurationItems(columnsArray);
        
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

        const result = await getSelectedCurationItems(query);
        if (result.success) {
            return res.json(result.data);
        } else {
            return res.status(500).json({ success: false, error: result.error });
        }
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
});

router.delete("/", async (req, res) => {
	const { curationId, keyboardId } = req.body;

	const deleteResult = await removeFromCuration(curationId, keyboardId);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});