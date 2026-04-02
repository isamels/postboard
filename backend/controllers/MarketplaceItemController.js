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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedMarketplaceItems(columnsArray);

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

        const result = await getSelectedMarkerplaceItems(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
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