import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { paymentService } from "../services/payment.service";

export const paymentKeys = {
    byBooking: (bookingId: string) => ["payments", bookingId] as const,
};

/** Fetch payment status for a booking */
export function usePayment(bookingId: string) {
    return useQuery({
        queryKey: paymentKeys.byBooking(bookingId),
        queryFn: () => paymentService.getByBookingId(bookingId),
        enabled: !!bookingId,
    });
}

/** Upload payment proof image */
export function useUploadProof() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ bookingId, file }: { bookingId: string; file: File }) =>
            paymentService.uploadProof(bookingId, file),
        onSuccess: (_data, variables) => {
            qc.invalidateQueries({
                queryKey: paymentKeys.byBooking(variables.bookingId),
            });
        },
    });
}
