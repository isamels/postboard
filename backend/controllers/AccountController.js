import express from "express";
import {
	authorize,
	createAccount,
	deleteAccount,
	getAccountById,
	getAccounts,
	updateAccount,
} from "../repositories/AccountRepository.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

export const router = express.Router();

router.post("/", async (req, res) => {
	const { username, password, bio } = req.body;

	const newAccount = await createAccount(username, password, bio);

	if (newAccount) {
        const token = jwt.sign({ id: newAccount.accountId }, process.env.JWT_SECRET, { expiresIn: "1h" });
		res.json({ success: true, token });
	} else {
		res.status(500).json({ success: false });
	}
});

// TODO: getAccount and getAccounts all return passwords; decide how to hold auth state on frontend then we can modify
router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const account = await getAccountById(id);

	return res.json(account);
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

	const account = await authorize(username, password);

	if (account) {
        const token = jwt.sign({ id: account.accountId }, process.env.JWT_SECRET, { expiresIn: "1h" });
		res.json({ success: true, token });
	} else {
		res.status(500).json({ success: false });
	}
});

export { router as accountRouter };
