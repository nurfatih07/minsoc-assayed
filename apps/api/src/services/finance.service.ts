import { eq, and, gte, lte, sql, desc } from "drizzle-orm";
import { db } from "../db/index.js";
import { transaction } from "../db/schema/index.js";
import { generateTransactionCode } from "../lib/transaction-code.js";

export const financeService = {
    /**
     * MTD metrics: total income, total expenses, net profit
     */
    async getMetrics(yearMonth: string) {
        const startDate = new Date(`${yearMonth}-01T00:00:00`);
        const [year, month] = yearMonth.split("-").map(Number);
        const lastDay = new Date(year, month, 0).getDate();
        const endDate = new Date(
            `${yearMonth}-${lastDay.toString().padStart(2, "0")}T23:59:59`
        );

        const [income] = await db
            .select({
                total: sql<number>`COALESCE(SUM(${transaction.amount}), 0)`,
            })
            .from(transaction)
            .where(
                and(
                    eq(transaction.type, "income"),
                    gte(transaction.createdAt, startDate),
                    lte(transaction.createdAt, endDate)
                )
            );

        const [expenses] = await db
            .select({
                total: sql<number>`COALESCE(SUM(${transaction.amount}), 0)`,
            })
            .from(transaction)
            .where(
                and(
                    eq(transaction.type, "expense"),
                    gte(transaction.createdAt, startDate),
                    lte(transaction.createdAt, endDate)
                )
            );

        const totalIncome = income?.total ?? 0;
        const totalExpenses = expenses?.total ?? 0;
        const netProfit = totalIncome - totalExpenses;
        const margin =
            totalIncome > 0
                ? Math.round((netProfit / totalIncome) * 1000) / 10
                : 0;

        return { totalIncome, totalExpenses, netProfit, margin };
    },

    /**
     * Cash flow trend data grouped by day
     */
    async getCashFlowTrend(startDate: Date, endDate: Date) {
        const result = await db
            .select({
                date: sql<string>`DATE(${transaction.createdAt})`,
                type: transaction.type,
                total: sql<number>`SUM(${transaction.amount})`,
            })
            .from(transaction)
            .where(
                and(
                    gte(transaction.createdAt, startDate),
                    lte(transaction.createdAt, endDate)
                )
            )
            .groupBy(sql`DATE(${transaction.createdAt})`, transaction.type)
            .orderBy(sql`DATE(${transaction.createdAt})`);

        return result;
    },

    /**
     * Revenue breakdown by category
     */
    async getRevenueSources(yearMonth: string) {
        const startDate = new Date(`${yearMonth}-01T00:00:00`);
        const [year, month] = yearMonth.split("-").map(Number);
        const lastDay = new Date(year, month, 0).getDate();
        const endDate = new Date(
            `${yearMonth}-${lastDay.toString().padStart(2, "0")}T23:59:59`
        );

        const result = await db
            .select({
                category: transaction.category,
                total: sql<number>`SUM(${transaction.amount})`,
            })
            .from(transaction)
            .where(
                and(
                    eq(transaction.type, "income"),
                    gte(transaction.createdAt, startDate),
                    lte(transaction.createdAt, endDate)
                )
            )
            .groupBy(transaction.category);

        // Calculate percentages
        const grandTotal = result.reduce((acc: number, r: { category: string; total: number }) => acc + (r.total || 0), 0);
        return result.map((r: { category: string; total: number }) => ({
            category: r.category,
            total: r.total,
            percentage:
                grandTotal > 0
                    ? Math.round(((r.total || 0) / grandTotal) * 1000) / 10
                    : 0,
        }));
    },

    /**
     * Paginated transaction list
     */
    async getTransactions(limit = 20, offset = 0) {
        const results = await db
            .select()
            .from(transaction)
            .orderBy(desc(transaction.createdAt))
            .limit(limit)
            .offset(offset);
        return results;
    },

    /**
     * Create a new expense
     */
    async createExpense(data: {
        amount: number;
        description: string;
        category: string;
    }) {
        const [result] = await db
            .insert(transaction)
            .values({
                transactionCode: generateTransactionCode("expense"),
                type: "expense",
                amount: data.amount,
                description: data.description,
                category: data.category,
                status: "cleared",
            })
            .returning();
        return result;
    },
};
