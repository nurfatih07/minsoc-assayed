import { apiClient } from "../lib/api-client";
import type { Pitch, CreatePitchRequest } from "../types";

export const pitchService = {
    getAll() {
        return apiClient.get<Pitch[]>("/api/pitches");
    },

    getById(id: string) {
        return apiClient.get<Pitch>(`/api/pitches/${id}`);
    },

    create(data: CreatePitchRequest) {
        return apiClient.post<Pitch>("/api/pitches", data);
    },

    update(id: string, data: Partial<CreatePitchRequest & { isActive: boolean }>) {
        return apiClient.patch<Pitch>(`/api/pitches/${id}`, data);
    },

    remove(id: string) {
        return apiClient.delete<{ message: string }>(`/api/pitches/${id}`);
    },
};
