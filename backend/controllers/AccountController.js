import express from "express";
import {
	authorize,
	createAccount,
	deleteAccount,
	getAccountById,
	getAccounts,
	getProjectedAccounts,
	getSelectedAccounts,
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

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedAccounts(columnsArray);
        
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

        const result = await getSelectedAccounts(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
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

export { router as accountRouter }