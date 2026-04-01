import express from "express";
import {
	createMarketplaceItem,
	deleteMarketplaceItem,
	getMarketplaceItemById,
	getMarketplaceItems,
	getProjectedMarketplaceItems,
	getSelectedMarkerplaceItems,
	updateMarketplaceItem,
} from "../repositories/MarketplaceItemRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { title, description, isSelling, price, accountId, keyboardId } =
		req.body;

	const insertResult = await createMarketplaceItem(
		title,
		description,
		isSelling,
		price,
		accountId,
		keyboardId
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
        const projectionResult = await getProjectedMarketplaceItems(columnsArray);
        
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

        const result = await getSelectedMarkerplaceItems(query);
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

	const marketplaceItem = await getMarketplaceItemById(id);

	return res.json(marketplaceItem);
});

router.get("/", async (req, res) => {
	const marketplaceItems = await getMarketplaceItems();

	return res.json(marketplaceItems);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { title, description, price, keyboardId } = req.body;

	const updateResult = await updateMarketplaceItem(
		id,
		title,
		description,
		price,
		keyboardId
	);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteMarketplaceItem(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});