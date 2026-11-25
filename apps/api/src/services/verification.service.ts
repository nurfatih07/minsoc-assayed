import { eq, and, gte, lte, count, sql } from "drizzle-orm";
import { db, type Transaction } from "../db/index.js";
import {
    payment,
    booking,
    timeSlot,
    transaction,
} from "../db/schema/index.js";
import { generateTransactionCode } from "../lib/transaction-code.js";

export const verificationService = {
    /**
     * List all pending payment verifications with booking & slot details
     */
    async listPending(_search?: string) {
        const query = db
            .select({
                paymentId: payment.id,
                bookingId: payment.bookingId,
                bookingCode: booking.bookingCode,
                customerName: booking.customerName,
                customerPhone: booking.customerPhone,
                proofImageUrl: payment.proofImageUrl,
                totalAmount: booking.amountDue,
                date: timeSlot.date,
                startTime: timeSlot.startTime,
                endTime: timeSlot.endTime,
                pitchId: timeSlot.pitchId,
                createdAt: payment.createdAt,
            })
            .from(payment)
            .innerJoin(booking, eq(payment.bookingId, booking.id))
            .innerJoin(timeSlot, eq(booking.timeSlotId, timeSlot.id))
            .where(eq(payment.status, "pending"))
            .orderBy(sql`${payment.createdAt} DESC`);

        return query;
    },

    /**
     * Get verification stats: pending, approved today, rejected today
     */
    async getStats(today: string) {
        const [pendingCount] = await db
            .select({ count: count() })
            .from(payment)
            .where(eq(payment.status, "pending"));

        const [approvedToday] = await db
            .select({ count: count() })
            .from(payment)
            .where(
                and(
                    eq(payment.status, "approved"),
                    gte(payment.verifiedAt, new Date(`${today}T00:00:00`)),
                    lte(payment.verifiedAt, new Date(`${today}T23:59:59`))
                )
            );

        const [rejectedToday] = await db
            .select({ count: count() })
            .from(payment)
            .where(
                and(
                    eq(payment.status, "rejected"),
                    gte(payment.verifiedAt, new Date(`${today}T00:00:00`)),
                    lte(payment.verifiedAt, new Date(`${today}T23:59:59`))
                )
            );

        return {
            pending: pendingCount?.count ?? 0,
            approvedToday: approvedToday?.count ?? 0,
            rejectedToday: rejectedToday?.count ?? 0,
        };
    },

    /**
     * Approve a payment — transitions booking to confirmed and slot to booked
     */
    async approve(paymentId: string, adminUserId: string) {
        return db.transaction(async (tx: Transaction) => {
            // Update payment
            const [updatedPayment] = await tx
                .update(payment)
                .set({
                    status: "approved",
                    verifiedBy: adminUserId,
                    verifiedAt: new Date(),
                    updatedAt: new Date(),
                })
                .where(eq(payment.id, paymentId))
                .returning();

            if (!updatedPayment) throw new Error("Payment not found");

            // Get booking
            const [bk] = await tx
                .select()
                .from(booking)
                .where(eq(booking.id, updatedPayment.bookingId));

            // Update booking status
            await tx
                .update(booking)
                .set({ status: "confirmed", updatedAt: new Date() })
                .where(eq(booking.id, updatedPayment.bookingId));

            // Update time slot to booked
            if (bk) {
                await tx
                    .update(timeSlot)
                    .set({ status: "booked", updatedAt: new Date() })
                    .where(eq(timeSlot.id, bk.timeSlotId));

                // Create income transaction
                await tx.insert(transaction).values({
                    transactionCode: generateTransactionCode("income"),
                    bookingId: bk.id,
                    type: "income",
                    amount: bk.amountDue,
                    description: `Booking ${bk.bookingCode} - ${bk.customerName}`,
                    category: "rental",
                    status: "completed",
                });
            }

            return updatedPayment;
        });
    },

    /**
     * Reject a payment — releases the slot back to available
     */
    async reject(paymentId: string, adminUserId: string, reason?: string) {
        return db.transaction(async (tx: Transaction) => {
            const [updatedPayment] = await tx
                .update(payment)
                .set({
                    status: "rejected",
                    verifiedBy: adminUserId,
                    verifiedAt: new Date(),
                    rejectionReason: reason,
                    updatedAt: new Date(),
                })
                .where(eq(payment.id, paymentId))
                .returning();

            if (!updatedPayment) throw new Error("Payment not found");

            // Get booking
            const [bk] = await tx
                .select()
                .from(booking)
                .where(eq(booking.id, updatedPayment.bookingId));

            // Cancel booking
            await tx
                .update(booking)
                .set({ status: "cancelled", updatedAt: new Date() })
                .where(eq(booking.id, updatedPayment.bookingId));

            // Release slot
            if (bk) {
                await tx
                    .update(timeSlot)
                    .set({ status: "available", updatedAt: new Date() })
                    .where(eq(timeSlot.id, bk.timeSlotId));
            }

            return updatedPayment;
        });
    },
};
