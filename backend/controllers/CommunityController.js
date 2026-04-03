import express from "express";
import {
	createCommunity,
	deleteCommunity,
	getCommunities,
	getCommunityById,
	getCommunityParticipants,
	updateCommunity,
  getProjectedCommunities,
  getSelectedCommunities,
  getActiveCommunities,
  getTopContributors
} from "../repositories/CommunityRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { name, description } = req.body;

	const insertResult = await createCommunity(name, description);

	if (insertResult.success) {
		res.json({ success: true, id: insertResult.id });
	} else {
		res.status(500).json({ success: false });
	}
});

// query: { columns: "col1. col2, ..."}
router.get("/projection", async (req, res) => {
    try {
        const { columns } = req.query;
        const columnsArray = columns.split(",").map(col => col.trim());
        const projectionResult = await getProjectedCommunities(columnsArray);
        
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

        const result = await getSelectedCommunities(query);
        
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

router.get("/active", async (req, res) => {
	const communities = await getActiveCommunities();

	return res.json(communities);
});

router.get("/leaderboard", async (req, res) => {
	const contributors = await getTopContributors();

	return res.json(contributors);
});

router.get("/:id/participants", async (req, res) => {
	const { id } = req.params;

	const participants = await getCommunityParticipants(id);

	return res.json(participants);
});

// TODO: get posts by community?

router.get("/:id", async (req, res) => {
	const { id } = req.params;

	const community = await getCommunityById(id);

	return res.json(community);
});

router.get("/", async (req, res) => {
	const communities = await getCommunities();

	return res.json(communities);
});

router.put("/:id", async (req, res) => {
	const { id } = req.params;
	const { name, description } = req.body;

	const updateResult = await updateCommunity(id, name, description);

	if (updateResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});

router.delete("/:id", async (req, res) => {
	const { id } = req.params;

	const deleteResult = await deleteCommunity(id);

	if (deleteResult) {
		res.json({ success: true });
	} else {
		res.status(500).json({ success: false });
	}
});