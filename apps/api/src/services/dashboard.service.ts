import { eq, and, sql, gte, lte, count } from "drizzle-orm";
import { db } from "../db/index.js";
import {
    booking,
    payment,
    transaction,
    timeSlot,
} from "../db/schema/index.js";

export const dashboardService = {
    /**
     * Get today's stats: bookings count, pending verifications, income, expenses
     */
    async getStats(today: string) {
        // Bookings today
        const [bookingsToday] = await db
            .select({ count: count() })
            .from(booking)
            .innerJoin(timeSlot, eq(booking.timeSlotId, timeSlot.id))
            .where(eq(timeSlot.date, today));

        // Pending verifications
        const [pendingCount] = await db
            .select({ count: count() })
            .from(payment)
            .where(eq(payment.status, "pending"));

        // Income today
        const [incomeToday] = await db
            .select({
                total: sql<number>`COALESCE(SUM(${transaction.amount}), 0)`,
            })
            .from(transaction)
            .where(
                and(
                    eq(transaction.type, "income"),
                    gte(transaction.createdAt, new Date(`${today}T00:00:00`)),
                    lte(transaction.createdAt, new Date(`${today}T23:59:59`))
                )
            );

        // Expenses today
        const [expenseToday] = await db
            .select({
                total: sql<number>`COALESCE(SUM(${transaction.amount}), 0)`,
            })
            .from(transaction)
            .where(
                and(
                    eq(transaction.type, "expense"),
                    gte(transaction.createdAt, new Date(`${today}T00:00:00`)),
                    lte(transaction.createdAt, new Date(`${today}T23:59:59`))
                )
            );

        return {
            bookingsToday: bookingsToday?.count ?? 0,
            pendingVerifications: pendingCount?.count ?? 0,
            incomeToday: incomeToday?.total ?? 0,
            expenseToday: expenseToday?.total ?? 0,
        };
    },

    /**
     * Recent bookings for the table
     */
    async getRecentBookings(limit = 10) {
        return db
            .select({
                id: booking.id,
                bookingCode: booking.bookingCode,
                customerName: booking.customerName,
                status: booking.status,
                timeSlotId: booking.timeSlotId,
                createdAt: booking.createdAt,
                startTime: timeSlot.startTime,
                endTime: timeSlot.endTime,
                date: timeSlot.date,
            })
            .from(booking)
            .innerJoin(timeSlot, eq(booking.timeSlotId, timeSlot.id))
            .orderBy(sql`${booking.createdAt} DESC`)
            .limit(limit);
    },

    /**
     * Today's timeline — all slots for the day across all pitches
     */
    async getTodayTimeline(today: string) {
        return db
            .select()
            .from(timeSlot)
            .where(eq(timeSlot.date, today))
            .orderBy(timeSlot.startTime);
    },
};
