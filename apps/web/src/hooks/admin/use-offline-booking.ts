import { useMutation, useQueryClient } from "@tanstack/react-query";
import { offlineBookingService } from "../../services/admin/offline-booking.service";
import type { CreateOfflineBookingRequest } from "../../types";
import { dashboardKeys } from "./use-dashboard";

/** Create an offline (walk-in) booking */
export function useCreateOfflineBooking() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreateOfflineBookingRequest) =>
            offlineBookingService.create(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: dashboardKeys.stats });
            qc.invalidateQueries({ queryKey: ["admin", "schedule"] });
            qc.invalidateQueries({ queryKey: ["bookings", "slots"] });
        },
    });
}
