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
} from "../repositories/CommunityRepository.js";

export const router = express.Router();

router.post("/", async (req, res) => {
	const { name, description } = req.body;

	const insertResult = await createCommunity(name, description);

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
        const projectionResult = await getProjectedCommunities(columnsArray);
        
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

        const result = await getSelectedCommunities(query);
        if (result.success) {
            return res.json(result.data);
        } else {
            return res.status(500).json({ success: false, error: result.error });
        }
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message });
    }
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
	const { description } = req.body;

	const updateResult = await updateCommunity(id, description);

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