import { apiClient } from "../../lib/api-client";
import type {
    FacilitySettings,
    UpdateSettingsRequest,
    AdminUser,
    Role,
} from "../../types";

export const settingsService = {
    get() {
        return apiClient.get<FacilitySettings>("/api/admin/settings");
    },

    update(data: UpdateSettingsRequest) {
        return apiClient.patch<FacilitySettings>("/api/admin/settings", data);
    },

    listAdmins() {
        return apiClient.get<AdminUser[]>("/api/admin/settings/admins");
    },

    updateAdminRole(userId: string, role: Role) {
        return apiClient.patch<AdminUser>(
            `/api/admin/settings/admins/${userId}`,
            { role }
        );
    },
};
