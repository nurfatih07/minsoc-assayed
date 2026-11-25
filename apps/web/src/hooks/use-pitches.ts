import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { pitchService } from "../services/pitch.service";
import type { CreatePitchRequest } from "../types";

export const pitchKeys = {
    all: ["pitches"] as const,
    detail: (id: string) => ["pitches", id] as const,
};

/** Fetch all active pitches */
export function usePitches() {
    return useQuery({
        queryKey: pitchKeys.all,
        queryFn: () => pitchService.getAll(),
    });
}

/** Fetch a single pitch by ID */
export function usePitch(id: string) {
    return useQuery({
        queryKey: pitchKeys.detail(id),
        queryFn: () => pitchService.getById(id),
        enabled: !!id,
    });
}

/** Create a new pitch (admin) */
export function useCreatePitch() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: CreatePitchRequest) => pitchService.create(data),
        onSuccess: () => qc.invalidateQueries({ queryKey: pitchKeys.all }),
    });
}

/** Update a pitch (admin) */
export function useUpdatePitch() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({
            id,
            data,
        }: {
            id: string;
            data: Partial<CreatePitchRequest & { isActive: boolean }>;
        }) => pitchService.update(id, data),
        onSuccess: () => qc.invalidateQueries({ queryKey: pitchKeys.all }),
    });
}

/** Delete (soft) a pitch (admin) */
export function useDeletePitch() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => pitchService.remove(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: pitchKeys.all }),
    });
}
