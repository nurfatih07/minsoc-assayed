import { Router } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "../auth/index.js";

const router = Router();

// Better Auth handles all auth routes automatically
// All requests to /api/auth/* are forwarded to Better Auth
router.all("/*splat", toNodeHandler(auth));

export default router;
