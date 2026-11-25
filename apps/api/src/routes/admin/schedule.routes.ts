import { Router } from "express";
import { scheduleService } from "../../services/schedule.service.js";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const month =
            (req.query.month as string) ||
            new Date().toISOString().slice(0, 7); // YYYY-MM
        const data = await scheduleService.getMonthlySchedule(month);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch schedule" });
    }
});

router.get("/today", async (_req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];
        const data = await scheduleService.getTodaySummary(today);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch today summary" });
    }
});

router.post("/maintenance", async (req, res) => {
    try {
        const { slotIds } = req.body;
        if (!Array.isArray(slotIds)) {
            res.status(400).json({ error: "slotIds must be an array" });
            return;
        }
        const data = await scheduleService.setMaintenance(slotIds);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to set maintenance" });
    }
});

export default router;
