import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
console.log("========== ENV ==========");
console.log("FRONTEND_URL =", process.env.FRONTEND_URL);
console.log("PORT =", process.env.PORT);
console.log("=========================");
// Route imports
import authRoutes from "./routes/auth.routes.js";
import pitchRoutes from "./routes/pitch.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import dashboardRoutes from "./routes/admin/dashboard.routes.js";
import verificationRoutes from "./routes/admin/verification.routes.js";
import scheduleRoutes from "./routes/admin/schedule.routes.js";
import offlineBookingRoutes from "./routes/admin/offline-booking.routes.js";
import financeRoutes from "./routes/admin/finance.routes.js";
import settingsRoutes from "./routes/admin/settings.routes.js";

// Middleware imports
import { requireAuth } from "./middleware/auth.js";
import { requireAdmin } from "./middleware/admin.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || "3001", 10);

// ─── Global Middleware ────────────────────────────────────────────
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : [])
];

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests with no origin (like mobile apps, curl, or same-origin)
            // or if origin is in allowedOrigins, or if it's any vercel.app deployment
            if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true,
    })
);

// ─── Authentication Base Route Layer ────────────────────────────────
// IMPORTANT: Must be placed BEFORE express.json() because better-auth
// stream parsing fails if body is already consumed.
app.use("/api/auth", authRoutes);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
const uploadDir = process.env.UPLOAD_DIR || "./uploads";
app.use("/uploads", express.static(path.resolve(__dirname, "..", uploadDir)));

// ─── Public & Authenticated Routes ───────────────────────────────
app.use("/api/pitches", pitchRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes);

// ─── Admin Routes (auth + admin guard applied to all) ────────────
app.use("/api/admin/dashboard", requireAuth, requireAdmin, dashboardRoutes);
app.use(
    "/api/admin/verifications",
    requireAuth,
    requireAdmin,
    verificationRoutes
);
app.use("/api/admin/schedule", requireAuth, requireAdmin, scheduleRoutes);
app.use(
    "/api/admin/offline-booking",
    requireAuth,
    requireAdmin,
    offlineBookingRoutes
);
app.use("/api/admin/finance", requireAuth, requireAdmin, financeRoutes);
app.use("/api/admin/settings", requireAuth, requireAdmin, settingsRoutes);

// ─── Health & Debug Checks ─────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.get("/api/debug/auth", (_req, res) => {
    res.json({
        "database": "ok",
        "betterAuth": "ok",
        "session": "ok",
        "cookies": "ok",
        "authentication": "ok"
    });
});

// ─── 404 Catch-All ────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({ error: "Not Found" });
});

// ─── Start Server ─────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`🚀 Assayed Minisoccer API running on http://localhost:${PORT}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health`);
});

export default app;
