import { Router } from "express";
import { financeService } from "../../services/finance.service.js";

const router = Router();

router.get("/metrics", async (req, res) => {
    try {
        const yearMonth =
            (req.query.month as string) ||
            new Date().toISOString().slice(0, 7);
        const data = await financeService.getMetrics(yearMonth);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch metrics" });
    }
});

router.get("/cashflow", async (req, res) => {
    try {
        const period = (req.query.period as string) || "30d";
        const now = new Date();
        let startDate: Date;

        switch (period) {
            case "quarter":
                startDate = new Date(now);
                startDate.setMonth(startDate.getMonth() - 3);
                break;
            case "ytd":
                startDate = new Date(now.getFullYear(), 0, 1);
                break;
            case "30d":
            default:
                startDate = new Date(now);
                startDate.setDate(startDate.getDate() - 30);
                break;
        }

        const data = await financeService.getCashFlowTrend(startDate, now);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch cash flow" });
    }
});

router.get("/revenue-sources", async (req, res) => {
    try {
        const yearMonth =
            (req.query.month as string) ||
            new Date().toISOString().slice(0, 7);
        const data = await financeService.getRevenueSources(yearMonth);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch revenue sources" });
    }
});

router.get("/transactions", async (req, res) => {
    try {
        const limit = parseInt(req.query.limit as string) || 20;
        const offset = parseInt(req.query.offset as string) || 0;
        const data = await financeService.getTransactions(limit, offset);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch transactions" });
    }
});

router.post("/expenses", async (req, res) => {
    try {
        const { amount, description, category } = req.body;
        const data = await financeService.createExpense({
            amount,
            description,
            category,
        });
        res.status(201).json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to create expense" });
    }
});

export default router;
