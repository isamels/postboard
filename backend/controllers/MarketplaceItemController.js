import express from "express";
import {
	createMarketplaceItem,
	deleteMarketplaceItem,
	getMarketplaceItemById,
	getMarketplaceItems,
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
