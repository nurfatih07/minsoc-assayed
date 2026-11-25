import { eq, and, gte, lte, count, sql } from "drizzle-orm";
import { db } from "../db/index.js";
import { timeSlot, booking } from "../db/schema/index.js";

export const scheduleService = {
    /**
     * Get all slots for a given month, grouped by date
     */
    async getMonthlySchedule(yearMonth: string) {
        // yearMonth format: "2026-07"
        const startDate = `${yearMonth}-01`;
        const [year, month] = yearMonth.split("-").map(Number);
        const lastDay = new Date(year, month, 0).getDate();
        const endDate = `${yearMonth}-${lastDay.toString().padStart(2, "0")}`;

        const slots = await db
            .select({
                slotId: timeSlot.id,
                pitchId: timeSlot.pitchId,
                date: timeSlot.date,
                startTime: timeSlot.startTime,
                endTime: timeSlot.endTime,
                slotStatus: timeSlot.status,
                bookingId: booking.id,
                bookingCode: booking.bookingCode,
                customerName: booking.customerName,
                bookingStatus: booking.status,
            })
            .from(timeSlot)
            .leftJoin(
                booking,
                and(
                    eq(booking.timeSlotId, timeSlot.id),
                    sql`${booking.status} != 'cancelled'`
                )
            )
            .where(
                and(gte(timeSlot.date, startDate), lte(timeSlot.date, endDate))
            )
            .orderBy(timeSlot.date, timeSlot.startTime);

        return slots;
    },

    /**
     * Today's summary: match count, capacity percentage, upcoming bookings
     */
    async getTodaySummary(today: string) {
        const [matchCount] = await db
            .select({ count: count() })
            .from(timeSlot)
            .where(
                and(
                    eq(timeSlot.date, today),
                    sql`${timeSlot.status} IN ('booked', 'pending')`
                )
            );

        const [totalSlots] = await db
            .select({ count: count() })
            .from(timeSlot)
            .where(eq(timeSlot.date, today));

        const total = totalSlots?.count ?? 0;
        const booked = matchCount?.count ?? 0;
        const capacity = total > 0 ? Math.round((booked / total) * 100) : 0;

        return {
            matchCount: booked,
            totalSlots: total,
            capacityPercent: capacity,
        };
    },

    /**
     * Block slots for maintenance
     */
    async setMaintenance(slotIds: string[]) {
        if (slotIds.length === 0) return [];

        const updated = [];
        for (const slotId of slotIds) {
            const [result] = await db
                .update(timeSlot)
                .set({ status: "maintenance", updatedAt: new Date() })
                .where(eq(timeSlot.id, slotId))
                .returning();
            if (result) updated.push(result);
        }
        return updated;
    },
};
