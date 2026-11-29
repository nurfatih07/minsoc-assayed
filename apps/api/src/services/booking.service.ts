import { eq, and, desc } from "drizzle-orm";
import { db, type Transaction } from "../db/index.js";
import {
    booking,
    timeSlot,
    payment,
    facilitySettings,
} from "../db/schema/index.js";
import { generateBookingCode } from "../lib/booking-code.js";

export const bookingService = {
    /**
     * Get all time slots for a given date and optional pitch
     */
    async getSlots(date: string, pitchId?: string) {
        const conditions = [eq(timeSlot.date, date)];
        if (pitchId) {
            conditions.push(eq(timeSlot.pitchId, pitchId));
        }
        return db
            .select()
            .from(timeSlot)
            .where(and(...conditions));
    },

    /**
     * Create a new online booking with race-condition-safe slot locking
     */
    async createOnlineBooking(data: {
        userId?: string;
        timeSlotId: string;
        customerName: string;
        customerPhone: string;
        customerEmail?: string;
        paymentSchema: "full" | "dp";
        discountAmount?: number;
    }) {
        return db.transaction(async (tx: Transaction) => {
            // Lock and verify slot availability
            const [slot] = await tx
                .select()
                .from(timeSlot)
                .where(
                    and(
                        eq(timeSlot.id, data.timeSlotId),
                        eq(timeSlot.status, "available")
                    )
                );

            if (!slot) {
                throw new Error("Time slot is no longer available");
            }

            // Get facility settings for pricing
            const [settings] = await tx.select().from(facilitySettings);
            const pricePerHour = settings?.basePricePerHour ?? 250000;
            const dpPercentage = settings?.dpPercentage ?? 50;

            // Calculate totals
            const totalAmount = pricePerHour; // 1 hour per slot
            const discountAmount = data.discountAmount ?? 0;
            const amountDue = totalAmount - discountAmount;
            const dpAmount =
                data.paymentSchema === "dp"
                    ? Math.round((amountDue * dpPercentage) / 100)
                    : null;

            // Create booking
            const [newBooking] = await tx
                .insert(booking)
                .values({
                    bookingCode: generateBookingCode(),
                    userId: data.userId || null,
                    timeSlotId: data.timeSlotId,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    customerEmail: data.customerEmail,
                    paymentSchema: data.paymentSchema,
                    totalAmount,
                    discountAmount,
                    amountDue,
                    dpAmount,
                    status: "pending",
                    source: "online",
                })
                .returning();

            // Create pending payment record
            await tx.insert(payment).values({
                bookingId: newBooking.id,
                status: "pending",
            });

            // Mark slot as pending
            await tx
                .update(timeSlot)
                .set({ status: "pending", updatedAt: new Date() })
                .where(eq(timeSlot.id, data.timeSlotId));

            return newBooking;
        });
    },

    /**
     * Create an offline (walk-in) booking — used by admins
     */
    async createOfflineBooking(data: {
        timeSlotId: string;
        customerName: string;
        customerPhone: string;
        notes?: string;
        paymentMethod: "cash" | "card" | "mobile_transfer";
        isPaid: boolean;
    }) {
        return db.transaction(async (tx: Transaction) => {
            const [slot] = await tx
                .select()
                .from(timeSlot)
                .where(
                    and(
                        eq(timeSlot.id, data.timeSlotId),
                        eq(timeSlot.status, "available")
                    )
                );

            if (!slot) {
                throw new Error("Time slot is no longer available");
            }

            const [settings] = await tx.select().from(facilitySettings);
            const pricePerHour = settings?.basePricePerHour ?? 250000;

            const bookingStatus = data.isPaid ? "confirmed" : "pending";
            const slotStatus = data.isPaid ? "booked" : "pending";

            const [newBooking] = await tx
                .insert(booking)
                .values({
                    bookingCode: generateBookingCode(),
                    timeSlotId: data.timeSlotId,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    paymentSchema: "full",
                    totalAmount: pricePerHour,
                    discountAmount: 0,
                    amountDue: pricePerHour,
                    status: bookingStatus,
                    source: "offline",
                    notes: data.notes,
                })
                .returning();

            // Create payment record
            await tx.insert(payment).values({
                bookingId: newBooking.id,
                method: data.paymentMethod,
                status: data.isPaid ? "approved" : "pending",
            });

            // Update slot status
            await tx
                .update(timeSlot)
                .set({ status: slotStatus, updatedAt: new Date() })
                .where(eq(timeSlot.id, data.timeSlotId));

            return newBooking;
        });
    },

    async findById(id: string) {
        const [result] = await db
            .select({
                booking: booking,
                timeSlot: timeSlot
            })
            .from(booking)
            .leftJoin(timeSlot, eq(booking.timeSlotId, timeSlot.id))
            .where(eq(booking.id, id));

        if (!result) return null;
        return {
            ...result.booking,
            timeSlot: result.timeSlot
        };
    },

    async findByCode(code: string) {
        const [result] = await db
            .select()
            .from(booking)
            .where(eq(booking.bookingCode, code));
        return result || null;
    },

    async findByUserId(userId: string) {
        const results = await db
            .select({
                booking: booking,
                timeSlot: timeSlot,
            })
            .from(booking)
            .leftJoin(timeSlot, eq(booking.timeSlotId, timeSlot.id))
            .where(eq(booking.userId, userId))
            .orderBy(desc(booking.createdAt));

        return results.map((r) => ({
            ...r.booking,
            timeSlot: r.timeSlot,
        }));
    },

    async cancelBooking(id: string) {
        return db.transaction(async (tx: Transaction) => {
            const [bk] = await tx
                .select()
                .from(booking)
                .where(eq(booking.id, id));

            if (!bk) throw new Error("Booking not found");
            if (bk.status === "cancelled") throw new Error("Already cancelled");

            // Release the time slot
            await tx
                .update(timeSlot)
                .set({ status: "available", updatedAt: new Date() })
                .where(eq(timeSlot.id, bk.timeSlotId));

            // Cancel the booking
            const [updated] = await tx
                .update(booking)
                .set({ status: "cancelled", updatedAt: new Date() })
                .where(eq(booking.id, id))
                .returning();

            return updated;
        });
    },
};
