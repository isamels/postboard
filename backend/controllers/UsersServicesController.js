import express from "express";
import {
    getCommunityMemberCount,
    getMaxPostViewByUser,
    getUserParticipationCount,
    getUserReceiveMsgCount,
    getUserSendMsgCount
} from "../services/UsersService.js";

export const router = express.Router();

router.get("/communities/members", async (req, res) => {
    try {
        const result = await getCommunityMemberCount();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/users/participation", async (req, res) => {
    try {
        const result = await getUserParticipationCount();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/users/max-views", async (req, res) => {
    try {
        const result = await getMaxPostViewByUser();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/messages/sent", async (req, res) => {
    try {
        const result = await getUserSendMsgCount();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/messages/received", async (req, res) => {
    try {
        const result = await getUserReceiveMsgCount();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});