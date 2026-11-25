import { Router } from "express";
import { dashboardService } from "../../services/dashboard.service.js";

const router = Router();

router.get("/stats", async (_req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];
        const stats = await dashboardService.getStats(today);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
});

router.get("/recent-bookings", async (req, res) => {
    try {
        const limit = parseInt(req.query.limit as string) || 10;
        const data = await dashboardService.getRecentBookings(limit);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch recent bookings" });
    }
});

router.get("/timeline", async (_req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];
        const data = await dashboardService.getTodayTimeline(today);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch timeline" });
    }
});

export default router;
