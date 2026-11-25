import { apiClient } from "../../lib/api-client";
import type {
    FinanceMetrics,
    CashFlowEntry,
    RevenueSource,
    Transaction,
    CreateExpenseRequest,
} from "../../types";

export const financeService = {
    getMetrics(month?: string) {
        const param = month || new Date().toISOString().slice(0, 7);
        return apiClient.get<FinanceMetrics>(
            `/api/admin/finance/metrics?month=${param}`
        );
    },

    getCashFlow(period: "30d" | "quarter" | "ytd" = "30d") {
        return apiClient.get<CashFlowEntry[]>(
            `/api/admin/finance/cashflow?period=${period}`
        );
    },

    getRevenueSources(month?: string) {
        const param = month || new Date().toISOString().slice(0, 7);
        return apiClient.get<RevenueSource[]>(
            `/api/admin/finance/revenue-sources?month=${param}`
        );
    },

    getTransactions(limit = 20, offset = 0) {
        return apiClient.get<Transaction[]>(
            `/api/admin/finance/transactions?limit=${limit}&offset=${offset}`
        );
    },

    createExpense(data: CreateExpenseRequest) {
        return apiClient.post<Transaction>("/api/admin/finance/expenses", data);
    },
};
