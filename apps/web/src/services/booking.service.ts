import { apiClient } from "../lib/api-client";
import type { TimeSlot, Booking, CreateBookingRequest } from "../types";

export const bookingService = {
    getSlots(date: string, pitchId?: string) {
        const params = new URLSearchParams({ date });
        if (pitchId) params.set("pitchId", pitchId);
        return apiClient.get<TimeSlot[]>(`/api/bookings/slots?${params}`);
    },

    create(data: CreateBookingRequest) {
        return apiClient.post<Booking>("/api/bookings", data);
    },

    getById(id: string) {
        return apiClient.get<Booking>(`/api/bookings/${id}`);
    },

    getMyBookings() {
        return apiClient.get<Booking[]>("/api/bookings/my");
    },

    cancel(id: string) {
        return apiClient.patch<Booking>(`/api/bookings/${id}/cancel`);
    },
};
