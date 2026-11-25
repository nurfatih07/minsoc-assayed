import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { payment } from "../db/schema/index.js";

export const paymentService = {
    async findByBookingId(bookingId: string) {
        const [result] = await db
            .select()
            .from(payment)
            .where(eq(payment.bookingId, bookingId));
        return result || null;
    },

    async uploadProof(bookingId: string, proofImageUrl: string) {
        const [result] = await db
            .update(payment)
            .set({ proofImageUrl, updatedAt: new Date() })
            .where(eq(payment.bookingId, bookingId))
            .returning();
        return result;
    },
};
