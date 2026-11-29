const API_BASE_URL = typeof window !== "undefined" ? "" : (import.meta.env.VITE_API_URL || "http://localhost:3001");

interface RequestOptions extends Omit<RequestInit, "body"> {
    body?: unknown;
}

/**
 * Base API client with JSON handling and credentials.
 * All services use this for backend communication.
 */
async function request<T>(
    endpoint: string,
    options: RequestOptions = {}
): Promise<T> {
    const { body, headers, ...rest } = options;

    const config: RequestInit = {
        credentials: "include", // send session cookies
        headers: {
            "Content-Type": "application/json",
            ...headers,
        },
        ...rest,
    };

    if (body !== undefined) {
        config.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
        const error = await response.json().catch(() => ({
            error: response.statusText,
        }));
        throw new ApiError(response.status, error.error || "Request failed");
    }

    // Handle 204 No Content
    if (response.status === 204) {
        return undefined as T;
    }

    return response.json();
}

export class ApiError extends Error {
    status: number;
    constructor(
        status: number,
        message: string
    ) {
        super(message);
        this.status = status;
        this.name = "ApiError";
    }
}

/**
 * Upload a file via multipart/form-data
 */
async function uploadFile<T>(
    endpoint: string,
    fieldName: string,
    file: File
): Promise<T> {
    const formData = new FormData();
    formData.append(fieldName, file);

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        credentials: "include",
        body: formData,
        // Note: don't set Content-Type — browser sets it with boundary
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({
            error: response.statusText,
        }));
        throw new ApiError(response.status, error.error || "Upload failed");
    }

    return response.json();
}

export const apiClient = {
    get: <T>(endpoint: string) => request<T>(endpoint, { method: "GET" }),

    post: <T>(endpoint: string, body?: unknown) =>
        request<T>(endpoint, { method: "POST", body }),

    patch: <T>(endpoint: string, body?: unknown) =>
        request<T>(endpoint, { method: "PATCH", body }),

    delete: <T>(endpoint: string) => request<T>(endpoint, { method: "DELETE" }),

    upload: <T>(endpoint: string, fieldName: string, file: File) =>
        uploadFile<T>(endpoint, fieldName, file),
};
