import { apiClient } from "../../lib/api-client";
import type { ScheduleSlot, TodaySummary, TimeSlot } from "../../types";

export const scheduleService = {
    getMonthly(month?: string) {
        const param = month || new Date().toISOString().slice(0, 7);
        return apiClient.get<ScheduleSlot[]>(
            `/api/admin/schedule?month=${param}`
        );
    },

    getToday() {
        return apiClient.get<TodaySummary>("/api/admin/schedule/today");
    },

    setMaintenance(slotIds: string[]) {
        return apiClient.post<TimeSlot[]>("/api/admin/schedule/maintenance", {
            slotIds,
        });
    },
};
