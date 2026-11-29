import { Router } from "express";
import { paymentService } from "../services/payment.service.js";
import { optionalAuth } from "../middleware/auth.js";
import { uploadProof } from "../middleware/upload.js";

const router = Router();

// Upload payment proof
router.post(
    "/:bookingId/upload-proof",
    optionalAuth,
    uploadProof.single("proof"),
    async (req, res) => {
        try {
            if (!req.file) {
                res.status(400).json({ error: "No file uploaded" });
                return;
            }

            const proofImageUrl = `/uploads/${req.file.filename}`;
            const payment = await paymentService.uploadProof(
                req.params.bookingId as string,
                proofImageUrl
            );

            if (!payment) {
                res.status(404).json({ error: "Payment record not found" });
                return;
            }

            res.json(payment);
        } catch (err) {
            res.status(500).json({ error: "Failed to upload proof" });
        }
    }
);

// Get payment status
router.get("/:bookingId", optionalAuth, async (req, res) => {
    try {
        const payment = await paymentService.findByBookingId(
            req.params.bookingId as string
        );
        if (!payment) {
            res.status(404).json({ error: "Payment not found" });
            return;
        }
        res.json(payment);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch payment" });
    }
});

export default router;
