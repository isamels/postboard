import express from "express";
import {
    getAvgPriceByBrand,
    getKeyboardCountByCuration,
    getMaxPriceByBrand,
    getMinPriceByBrand,
    getSizeCount
} from "../services/KeyboardsService.js";

export const router = express.Router();

router.get("/brand/min-price", async (req, res) => {
    try {
        const result = await getMinPriceByBrand();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/brand/max-price", async (req, res) => {
    try {
        const result = await getMaxPriceByBrand();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/brand/avg-price", async (req, res) => {
    try {
        const result = await getAvgPriceByBrand();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/sizes/count", async (req, res) => {
    try {
        const result = await getSizeCount();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});

router.get("/curations/item-count", async (req, res) => {
    try {
        const result = await getKeyboardCountByCuration();

        if (result && result.success === false)
            return res.status(400).json({ success: false, error: result.error });
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ success: false, error: err.message});
    }
});