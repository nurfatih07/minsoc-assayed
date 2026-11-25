import { apiClient } from "../../lib/api-client";
import type { DashboardStats, RecentBooking, TimeSlot } from "../../types";

export const dashboardService = {
    getStats() {
        return apiClient.get<DashboardStats>("/api/admin/dashboard/stats");
    },

    getRecentBookings(limit = 10) {
        return apiClient.get<RecentBooking[]>(
            `/api/admin/dashboard/recent-bookings?limit=${limit}`
        );
    },

    getTimeline() {
        return apiClient.get<TimeSlot[]>("/api/admin/dashboard/timeline");
    },
};
