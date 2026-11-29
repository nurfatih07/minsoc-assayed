import { Router } from "express";
import { bookingService } from "../services/booking.service.js";
import {
    requireAuth,
    optionalAuth,
    type AuthenticatedRequest,
} from "../middleware/auth.js";

const router = Router();

// Public: Get available slots
router.get("/slots", async (req, res) => {
    try {
        const { date, pitchId } = req.query;
        if (!date || typeof date !== "string") {
            res.status(400).json({ error: "date query parameter is required" });
            return;
        }
        const slots = await bookingService.getSlots(
            date,
            typeof pitchId === "string" ? pitchId : undefined
        );
        res.json(slots);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch slots" });
    }
});

// Create online booking (supports both logged-in users and guests)
router.post("/", optionalAuth, async (req: AuthenticatedRequest, res) => {
    try {
        const {
            timeSlotId,
            customerName,
            customerPhone,
            customerEmail,
            paymentSchema,
            discountAmount,
        } = req.body;

        const booking = await bookingService.createOnlineBooking({
            userId: req.user?.id,
            timeSlotId,
            customerName,
            customerPhone,
            customerEmail,
            paymentSchema: paymentSchema || "full",
            discountAmount,
        });

        res.status(201).json(booking);
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "Unknown error";
        if (message === "Time slot is no longer available") {
            res.status(409).json({ error: message });
            return;
        }
        res.status(500).json({ error: "Failed to create booking" });
    }
});

// Authenticated: Get my bookings
router.get(
    "/my",
    requireAuth,
    async (req: AuthenticatedRequest, res) => {
        try {
            const bookings = await bookingService.findByUserId(req.user!.id);
            res.json(bookings);
        } catch (err) {
            res.status(500).json({ error: "Failed to fetch bookings" });
        }
    }
);

// Public/Optional: Get booking by ID
router.get("/:id", optionalAuth, async (req, res) => {
    try {
        const booking = await bookingService.findById(req.params.id as string);
        if (!booking) {
            res.status(404).json({ error: "Booking not found" });
            return;
        }
        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch booking" });
    }
});

// Authenticated: Cancel booking
router.patch(
    "/:id/cancel",
    requireAuth,
    async (req, res) => {
        try {
            const booking = await bookingService.cancelBooking(req.params.id as string);
            res.json(booking);
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Unknown error";
            res.status(400).json({ error: message });
        }
    }
);

export default router;
