import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "./auth.js";

export function requireAdmin(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): void {
    if (!req.user) {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }

    if (req.user.role !== "admin" && req.user.role !== "super_admin") {
        res.status(403).json({ error: "Forbidden: Admin access required" });
        return;
    }

    next();
}

export function requireSuperAdmin(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): void {
    if (!req.user) {
        res.status(401).json({ error: "Unauthorized" });
        return;
    }

    if (req.user.role !== "super_admin") {
        res.status(403).json({ error: "Forbidden: Super Admin access required" });
        return;
    }

    next();
}
