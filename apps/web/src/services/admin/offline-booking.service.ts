import { apiClient } from "../../lib/api-client";
import type { Booking, CreateOfflineBookingRequest } from "../../types";

export const offlineBookingService = {
    create(data: CreateOfflineBookingRequest) {
        return apiClient.post<Booking>("/api/admin/offline-booking", data);
    },
};
