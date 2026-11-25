import { Router } from "express";
import { pitchService } from "../services/pitch.service.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";

const router = Router();

// Public
router.get("/", async (_req, res) => {
    try {
        const pitches = await pitchService.findAll();
        res.json(pitches);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch pitches" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const pitch = await pitchService.findById(req.params.id as string);
        if (!pitch) {
            res.status(404).json({ error: "Pitch not found" });
            return;
        }
        res.json(pitch);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch pitch" });
    }
});

// Admin only
router.post("/", requireAuth, requireAdmin, async (req, res) => {
    try {
        const { name, type, description, pricePerHour } = req.body;
        const pitch = await pitchService.create({
            name,
            type,
            description,
            pricePerHour,
        });
        res.status(201).json(pitch);
    } catch (err) {
        res.status(500).json({ error: "Failed to create pitch" });
    }
});

router.patch("/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        const pitch = await pitchService.update(req.params.id as string, req.body);
        if (!pitch) {
            res.status(404).json({ error: "Pitch not found" });
            return;
        }
        res.json(pitch);
    } catch (err) {
        res.status(500).json({ error: "Failed to update pitch" });
    }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
    try {
        const pitch = await pitchService.softDelete(req.params.id as string);
        if (!pitch) {
            res.status(404).json({ error: "Pitch not found" });
            return;
        }
        res.json({ message: "Pitch deleted" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete pitch" });
    }
});

export default router;
