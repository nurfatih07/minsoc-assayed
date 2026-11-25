import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { scheduleService } from "../../services/admin/schedule.service";

export const scheduleKeys = {
    monthly: (month: string) => ["admin", "schedule", month] as const,
    today: ["admin", "schedule", "today"] as const,
};

/** Fetch monthly schedule data (all slots with booking info) */
export function useMonthlySchedule(month?: string) {
    const key = month || new Date().toISOString().slice(0, 7);
    return useQuery({
        queryKey: scheduleKeys.monthly(key),
        queryFn: () => scheduleService.getMonthly(month),
    });
}

/** Fetch today's schedule summary */
export function useTodaySummary() {
    return useQuery({
        queryKey: scheduleKeys.today,
        queryFn: () => scheduleService.getToday(),
    });
}

/** Set slots to maintenance */
export function useSetMaintenance() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (slotIds: string[]) => scheduleService.setMaintenance(slotIds),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ["admin", "schedule"] });
            qc.invalidateQueries({ queryKey: ["bookings", "slots"] });
        },
    });
}
