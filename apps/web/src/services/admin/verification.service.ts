import { apiClient } from "../../lib/api-client";
import type { PendingVerification, VerificationStats, Payment } from "../../types";

export const verificationService = {
    listPending() {
        return apiClient.get<PendingVerification[]>("/api/admin/verifications");
    },

    getStats() {
        return apiClient.get<VerificationStats>("/api/admin/verifications/stats");
    },

    approve(paymentId: string) {
        return apiClient.patch<Payment>(
            `/api/admin/verifications/${paymentId}/approve`
        );
    },

    reject(paymentId: string, reason?: string) {
        return apiClient.patch<Payment>(
            `/api/admin/verifications/${paymentId}/reject`,
            { reason }
        );
    },
};
