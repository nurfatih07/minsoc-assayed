import type { Request, Response, NextFunction } from "express";
import { auth } from "../auth/index.js";
import { fromNodeHeaders } from "better-auth/node";

export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
        name: string;
        email: string;
        role: string;
        phone?: string;
        image?: string;
    };
    session?: {
        id: string;
        userId: string;
        expiresAt: Date;
    };
}

export async function requireAuth(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
        });

        if (!session) {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }

        req.user = session.user as AuthenticatedRequest["user"];
        req.session = session.session as AuthenticatedRequest["session"];
        next();
    } catch {
        res.status(401).json({ error: "Unauthorized" });
    }
}

export async function optionalAuth(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
        });

        if (session) {
            req.user = session.user as AuthenticatedRequest["user"];
            req.session = session.session as AuthenticatedRequest["session"];
        }
    } catch {
        // No session, continue without user
    }
    next();
}
