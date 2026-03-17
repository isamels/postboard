import express from "express";
import {
	createKeyboard,
	deleteKeyboard,
	getKeyboardById,
	getKeyboards,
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
