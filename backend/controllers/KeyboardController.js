import express from "express";
import {
	createKeyboard,
	deleteKeyboard,
	getKeyboardById,
	getKeyboards,
	getProjectedKeyboards,
	getSelectedKeyboards,
	updateKeyboard,
} from "../repositories/KeyboardRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { name, brand, numKeys, price, description } = req.body;

	const insertResult = await createKeyboard(
		name,
		brand,
		numKeys,
		price,
		description
	);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

// query: { "columns": "col1, col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedKeyboards(columnsArray);
        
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

        const result = await getSelectedKeyboards(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const keyboard = await getKeyboardById(id);

	return res.json(keyboard);
});

router.get("/", async (req, res) => {
	const keyboards = await getKeyboards();

	return res.json(keyboards);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { name, brand, numKeys, price, description } = req.body;

	const updateResult = await updateKeyboard(
		id,
		name,
		brand,
		numKeys,
		price,
		description
	);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteKeyboard(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});
