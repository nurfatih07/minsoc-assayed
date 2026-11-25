import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { bookingService } from "../services/booking.service";
import type { CreateBookingRequest } from "../types";

export const bookingKeys = {
    slots: (date: string, pitchId?: string) =>
        ["bookings", "slots", date, pitchId] as const,
    detail: (id: string) => ["bookings", id] as const,
    my: ["bookings", "my"] as const,
};

/** Fetch available time slots for a date (and optional pitch) */
export function useSlots(date: string, pitchId?: string) {
    return useQuery({
        queryKey: bookingKeys.slots(date, pitchId),
        queryFn: () => bookingService.getSlots(date, pitchId),
        enabled: !!date,
    });
}

/** Fetch a single booking by ID */
export function useBooking(id: string) {
    return useQuery({
        queryKey: bookingKeys.detail(id),
        queryFn: () => bookingService.getById(id),
        enabled: !!id,
    });
}

/** Fetch current user's bookings */
export function useMyBookings() {
    return useQuery({
        queryKey: bookingKeys.my,
        queryFn: () => bookingService.getMyBookings(),
    });
}

/** Create a new online booking */
export function useCreateBooking() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateBookingRequest) => bookingService.create(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["bookings"] });
        },
    });
}

/** Cancel a booking */
export function useCancelBooking() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => bookingService.cancel(id),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["bookings"] });
        },
    });
}
