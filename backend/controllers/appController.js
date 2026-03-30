import express from "express";
import { testOracleConnection } from "../db/index.js";

// TODO: extract testOracleConnection if needed and remove file

export const router = express.Router();

// ----------------------------------------------------------
// API endpoints
// Modify or extend these routes based on your project's needs.
router.get("/check-db-connection", async (req, res) => {
	const isConnect = await testOracleConnection();
	if (isConnect) {
		res.send("connected");
	} else {
		res.send("unable to connect");
	}
});
