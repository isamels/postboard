import express from "express";
import {
  checkJoined,
  getProjectedParticipations,
	getSelectedParticipations,
	joinCommunity,
	leaveCommunity,
  getCommunitiesByAccount
} from "../repositories/ParticipationRepository.js";

export const router = express.Router();

router.get("/", async (req, res) => {
  const { accountId, communityId } = JSON.parse(req.query.memberQuery);

	const result = await checkJoined(accountId, communityId);

	return res.json(result);
});

router.post("/", async (req, res) => {
	const { accountId, communityId } = req.body;

	const insertResult = await joinCommunity(accountId, communityId);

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
        const projectionResult = await getProjectedParticipations(columnsArray);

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

        const result = await getSelectedParticipations(query);

        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.delete("/", async (req, res) => {
	const { accountId, communityId } = req.body;

	const deleteResult = await leaveCommunity(accountId, communityId);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.get("/", async (req, res) => {
  const { accountId } = JSON.parse(req.query.memberQuery);
  console.log(accountId);

	const result = await checkJoined(accountId, communityId);
  console.log(result);

	return res.json(result);
});

router.get("/communities", async (req, res) => {
  const accountId = Number(req.query.account);

	const result = await getCommunitiesByAccount(accountId);

	return res.json(result);
});