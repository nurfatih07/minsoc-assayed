import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { financeService } from "../../services/admin/finance.service";
import type { CreateExpenseRequest } from "../../types";

export const financeKeys = {
    metrics: (month: string) => ["admin", "finance", "metrics", month] as const,
    cashFlow: (period: string) =>
        ["admin", "finance", "cashflow", period] as const,
    revenueSources: (month: string) =>
        ["admin", "finance", "revenue-sources", month] as const,
    transactions: (limit: number, offset: number) =>
        ["admin", "finance", "transactions", limit, offset] as const,
};

/** Fetch MTD finance metrics */
export function useFinanceMetrics(month?: string) {
    const key = month || new Date().toISOString().slice(0, 7);
    return useQuery({
        queryKey: financeKeys.metrics(key),
        queryFn: () => financeService.getMetrics(month),
    });
}

/** Fetch cash flow trend data */
export function useCashFlow(period: "30d" | "quarter" | "ytd" = "30d") {
    return useQuery({
        queryKey: financeKeys.cashFlow(period),
        queryFn: () => financeService.getCashFlow(period),
    });
}

/** Fetch revenue source breakdown */
export function useRevenueSources(month?: string) {
    const key = month || new Date().toISOString().slice(0, 7);
    return useQuery({
        queryKey: financeKeys.revenueSources(key),
        queryFn: () => financeService.getRevenueSources(month),
    });
}

/** Fetch paginated transactions */
export function useTransactions(limit = 20, offset = 0) {
    return useQuery({
        queryKey: financeKeys.transactions(limit, offset),
        queryFn: () => financeService.getTransactions(limit, offset),
    });
}

/** Create a new expense */
export function useCreateExpense() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateExpenseRequest) =>
            financeService.createExpense(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["admin", "finance"] });
        },
    });
}
