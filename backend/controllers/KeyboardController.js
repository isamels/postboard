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

// body: { "columns": "col1. col2, ..."}
router.post("/projection", async (req, res) => {
    console.log("Projection route hit!");  
    try {
        const { columns } = req.body;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedKeyboards(columnsArray);

        if (!projectionResult.success)
            return res.status(400).json({ success: false, error: projectionResult.error });
        
        return res.json(projectionResult);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
});

// body: { "query": {"logic": null, "column": "testing", "value": "test"}}
router.post("/selection", async (req, res) => {
    console.log("Selection route hit!");
    try {
        const { query } = req.body;

        if (!query)
            return res.status(400).json({ success: false, message: "no selection query provided" });

        const result = await getSelectedKeyboards(query);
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
    console.log("idroute hit!");  
	const { id } = req.params;

	const keyboard = await getKeyboardById(id);

	return res.json(keyboard);
});

router.get("/", async (req, res) => {
    console.log("nth route hit!");  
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
