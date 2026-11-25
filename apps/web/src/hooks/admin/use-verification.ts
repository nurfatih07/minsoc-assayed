import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { verificationService } from "../../services/admin/verification.service";
import { dashboardKeys } from "./use-dashboard";

export const verificationKeys = {
    pending: ["admin", "verifications", "pending"] as const,
    stats: ["admin", "verifications", "stats"] as const,
};

/** Fetch pending payment verifications */
export function usePendingVerifications() {
    return useQuery({
        queryKey: verificationKeys.pending,
        queryFn: () => verificationService.listPending(),
    });
}

/** Fetch verification stats (pending, approved today, rejected today) */
export function useVerificationStats() {
    return useQuery({
        queryKey: verificationKeys.stats,
        queryFn: () => verificationService.getStats(),
    });
}

/** Approve a payment */
export function useApprovePayment() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (paymentId: string) => verificationService.approve(paymentId),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: verificationKeys.pending });
            qc.invalidateQueries({ queryKey: verificationKeys.stats });
            qc.invalidateQueries({ queryKey: dashboardKeys.stats });
        },
    });
}

/** Reject a payment */
export function useRejectPayment() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            paymentId,
            reason,
        }: {
            paymentId: string;
            reason?: string;
        }) => verificationService.reject(paymentId, reason),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: verificationKeys.pending });
            qc.invalidateQueries({ queryKey: verificationKeys.stats });
            qc.invalidateQueries({ queryKey: dashboardKeys.stats });
        },
    });
}
