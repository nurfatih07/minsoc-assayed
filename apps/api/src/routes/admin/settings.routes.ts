import { Router } from "express";
import { settingsService } from "../../services/settings.service.js";
import { requireSuperAdmin } from "../../middleware/admin.js";

const router = Router();

// Facility settings
router.get("/", async (_req, res) => {
    try {
        const data = await settingsService.get();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch settings" });
    }
});

router.patch("/", async (req, res) => {
    try {
        const data = await settingsService.update(req.body);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to update settings" });
    }
});

// Admin user management (super admin only)
router.get("/admins", requireSuperAdmin, async (_req, res) => {
    try {
        const data = await settingsService.listAdmins();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to list admins" });
    }
});

router.patch("/admins/:id", requireSuperAdmin, async (req, res) => {
    try {
        const { role } = req.body;
        const data = await settingsService.updateAdminRole(
            req.params.id as string,
            role
        );
        if (!data) {
            res.status(404).json({ error: "User not found" });
            return;
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Failed to update admin role" });
    }
});

export default router;
