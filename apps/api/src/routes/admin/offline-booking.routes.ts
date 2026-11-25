import { Router } from "express";
import { bookingService } from "../../services/booking.service.js";

const router = Router();

router.post("/", async (req, res) => {
    try {
        const {
            timeSlotId,
            customerName,
            customerPhone,
            notes,
            paymentMethod,
            isPaid,
        } = req.body;

        const booking = await bookingService.createOfflineBooking({
            timeSlotId,
            customerName,
            customerPhone,
            notes,
            paymentMethod: paymentMethod || "cash",
            isPaid: isPaid ?? true,
        });

        res.status(201).json(booking);
    } catch (err: any) {
        if (err.message === "Time slot is no longer available") {
            res.status(409).json({ error: err.message });
            return;
        }
        res.status(500).json({ error: "Failed to create offline booking" });
    }
});

export default router;
