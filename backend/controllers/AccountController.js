import express from "express";
import {
	authorize,
	createAccount,
	deleteAccount,
	getAccountById,
	getAccounts,
	updateAccount,
} from "../repositories/AccountRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { username, password, bio } = req.body;

	const insertResult = await createAccount(username, password, bio);

	if (insertResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

// TODO: getAccount and getAccounts all return passwords; decide how to hold auth state on frontend then we can modify
router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const community = await getAccountById(id);

	return res.json(community);
});

router.get("/", async (req, res) => {
	const accounts = await getAccounts();

	return res.json(accounts);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { password, bio } = req.body;

	const updateResult = await updateAccount(id, password, bio);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteAccount(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.post("/authorize", async (req, res) => {
	const { username, password } = req.body;

	const authResult = await authorize(username, password);

	if (authResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

export { router as accountRouter };
