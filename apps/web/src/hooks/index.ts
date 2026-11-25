// ─── Client Hooks ──────────────────────────────────────────────
export { usePitches, usePitch, useCreatePitch, useUpdatePitch, useDeletePitch } from "./use-pitches";
export { useSlots, useBooking, useMyBookings, useCreateBooking, useCancelBooking } from "./use-bookings";
export { usePayment, useUploadProof } from "./use-payments";

// ─── Admin Hooks ───────────────────────────────────────────────
export { useDashboardStats, useRecentBookings, useDashboardTimeline } from "./admin/use-dashboard";
export { usePendingVerifications, useVerificationStats, useApprovePayment, useRejectPayment } from "./admin/use-verification";
export { useMonthlySchedule, useTodaySummary, useSetMaintenance } from "./admin/use-schedule";
export { useCreateOfflineBooking } from "./admin/use-offline-booking";
export { useFinanceMetrics, useCashFlow, useRevenueSources, useTransactions, useCreateExpense } from "./admin/use-finance";
export { useSettings, useUpdateSettings, useAdminUsers, useUpdateAdminRole } from "./admin/use-settings";
