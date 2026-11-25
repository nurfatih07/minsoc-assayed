import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../../services/admin/dashboard.service";

export const dashboardKeys = {
    stats: ["admin", "dashboard", "stats"] as const,
    recentBookings: (limit: number) =>
        ["admin", "dashboard", "recent-bookings", limit] as const,
    timeline: ["admin", "dashboard", "timeline"] as const,
};

/** Fetch dashboard stats (bookings today, pending, income, expenses) */
export function useDashboardStats() {
    return useQuery({
        queryKey: dashboardKeys.stats,
        queryFn: () => dashboardService.getStats(),
        refetchInterval: 1000 * 30, // auto-refresh every 30s
    });
}

/** Fetch recent bookings table */
export function useRecentBookings(limit = 10) {
    return useQuery({
        queryKey: dashboardKeys.recentBookings(limit),
        queryFn: () => dashboardService.getRecentBookings(limit),
    });
}

/** Fetch today's pitch timeline */
export function useDashboardTimeline() {
    return useQuery({
        queryKey: dashboardKeys.timeline,
        queryFn: () => dashboardService.getTimeline(),
    });
}
