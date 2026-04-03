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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedCurationItems(columnsArray);
   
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

        const result = await getSelectedCurationItems(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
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