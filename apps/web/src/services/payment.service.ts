import { apiClient } from "../lib/api-client";
import type { Payment } from "../types";

export const paymentService = {
    uploadProof(bookingId: string, file: File) {
        return apiClient.upload<Payment>(
            `/api/payments/${bookingId}/upload-proof`,
            "proof",
            file
        );
    },

    getByBookingId(bookingId: string) {
        return apiClient.get<Payment>(`/api/payments/${bookingId}`);
    },
};
