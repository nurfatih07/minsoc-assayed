import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { settingsService } from "../../services/admin/settings.service";
import type { UpdateSettingsRequest, Role } from "../../types";

export const settingsKeys = {
    facility: ["admin", "settings"] as const,
    admins: ["admin", "settings", "admins"] as const,
};

/** Fetch facility settings */
export function useSettings() {
    return useQuery({
        queryKey: settingsKeys.facility,
        queryFn: () => settingsService.get(),
    });
}

/** Update facility settings */
export function useUpdateSettings() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: UpdateSettingsRequest) => settingsService.update(data),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: settingsKeys.facility });
        },
    });
}

/** Fetch admin users (super admin only) */
export function useAdminUsers() {
    return useQuery({
        queryKey: settingsKeys.admins,
        queryFn: () => settingsService.listAdmins(),
    });
}

/** Update admin user role */
export function useUpdateAdminRole() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ userId, role }: { userId: string; role: Role }) =>
            settingsService.updateAdminRole(userId, role),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: settingsKeys.admins });
        },
    });
}
