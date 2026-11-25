import { Router } from "express";
import { verificationService } from "../../services/verification.service.js";
import type { AuthenticatedRequest } from "../../middleware/auth.js";

const router = Router();

router.get("/", async (_req, res) => {
    try {
        const data = await verificationService.listPending();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch verifications" });
    }
});

router.get("/stats", async (_req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];
        const stats = await verificationService.getStats(today);
        res.json(stats);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch verification stats" });
    }
});

router.patch(
    "/:paymentId/approve",
    async (req: AuthenticatedRequest, res) => {
        try {
            const result = await verificationService.approve(
                req.params.paymentId as string,
                req.user!.id
            );
            res.json(result);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Unknown error";
            res.status(400).json({ error: message });
        }
    }
);

router.patch(
    "/:paymentId/reject",
    async (req: AuthenticatedRequest, res) => {
        try {
            const { reason } = req.body;
            const result = await verificationService.reject(
                req.params.paymentId as string,
                req.user!.id,
                reason
            );
            res.json(result);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Unknown error";
            res.status(400).json({ error: message });
        }
    }
);

export default router;
