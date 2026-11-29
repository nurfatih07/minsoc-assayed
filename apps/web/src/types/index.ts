/**
 * Shared TypeScript types mirroring the backend schema.
 * Used by both services and hooks.
 */

// ─── Enums ─────────────────────────────────────────────────────
export type Role = "customer" | "admin" | "super_admin";
export type TimeSlotStatus = "available" | "pending" | "booked" | "maintenance";
export type PaymentSchema = "full" | "dp";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type BookingSource = "online" | "offline";
export type PaymentMethod = "bank_transfer" | "qris" | "cash" | "card" | "mobile_transfer";
export type PaymentStatus = "pending" | "approved" | "rejected";
export type TransactionType = "income" | "expense";
export type TransactionStatus = "completed" | "cleared" | "pending";

// ─── Entities ──────────────────────────────────────────────────
export interface Pitch {
    id: string;
    name: string;
    type: string;
    description: string | null;
    pricePerHour: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

export interface TimeSlot {
    id: string;
    pitchId: string;
    date: string;
    startTime: string;
    endTime: string;
    status: TimeSlotStatus;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

export interface Booking {
    id: string;
    bookingCode: string;
    userId: string | null;
    timeSlotId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string | null;
    paymentSchema: PaymentSchema;
    totalAmount: number;
    discountAmount: number;
    amountDue: number;
    dpAmount: number | null;
    status: BookingStatus;
    source: BookingSource;
    notes: string | null;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

export interface Payment {
    id: string;
    bookingId: string;
    method: PaymentMethod | null;
    proofImageUrl: string | null;
    status: PaymentStatus;
    rejectionReason: string | null;
    verifiedBy: string | null;
    verifiedAt: string | null;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

export interface Transaction {
    id: string;
    transactionCode: string;
    bookingId: string | null;
    type: TransactionType;
    amount: number;
    description: string;
    category: string;
    status: TransactionStatus;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

export interface FacilitySettings {
    id: string;
    facilityName: string;
    contactEmail: string | null;
    phone: string | null;
    address: string | null;
    basePricePerHour: number;
    dpPercentage: number;
    allowCancellation: boolean;
    cancellationWindowHours: number;
    createdAt: string;
    updatedAt: string;
    timeSlot?: TimeSlot;
}

// ─── API Response Types ────────────────────────────────────────
export interface DashboardStats {
    bookingsToday: number;
    pendingVerifications: number;
    incomeToday: number;
    expenseToday: number;
}

export interface RecentBooking {
    id: string;
    bookingCode: string;
    customerName: string;
    status: BookingStatus;
    timeSlotId: string;
    createdAt: string;
    startTime: string;
    endTime: string;
    date: string;
}

export interface PendingVerification {
    paymentId: string;
    bookingId: string;
    bookingCode: string;
    customerName: string;
    customerPhone: string;
    proofImageUrl: string | null;
    totalAmount: number;
    date: string;
    startTime: string;
    endTime: string;
    pitchId: string;
    createdAt: string;
}

export interface VerificationStats {
    pending: number;
    approvedToday: number;
    rejectedToday: number;
}

export interface ScheduleSlot {
    slotId: string;
    pitchId: string;
    date: string;
    startTime: string;
    endTime: string;
    slotStatus: TimeSlotStatus;
    bookingId: string | null;
    bookingCode: string | null;
    customerName: string | null;
    bookingStatus: BookingStatus | null;
}

export interface TodaySummary {
    matchCount: number;
    totalSlots: number;
    capacityPercent: number;
}

export interface FinanceMetrics {
    totalIncome: number;
    totalExpenses: number;
    netProfit: number;
    margin: number;
}

export interface CashFlowEntry {
    date: string;
    type: TransactionType;
    total: number;
}

export interface RevenueSource {
    category: string;
    total: number;
    percentage: number;
}

export interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: Role;
    image: string | null;
    createdAt: string;
}

// ─── Request DTOs ──────────────────────────────────────────────
export interface CreateBookingRequest {
    timeSlotId: string;
    customerName: string;
    customerPhone: string;
    customerEmail?: string;
    paymentSchema: PaymentSchema;
    discountAmount?: number;
}

export interface CreateOfflineBookingRequest {
    timeSlotId: string;
    customerName: string;
    customerPhone: string;
    notes?: string;
    paymentMethod: "cash" | "card" | "mobile_transfer";
    isPaid: boolean;
}

export interface CreatePitchRequest {
    name: string;
    type: string;
    description?: string;
    pricePerHour: number;
}

export interface CreateExpenseRequest {
    amount: number;
    description: string;
    category: string;
}

export interface UpdateSettingsRequest {
    facilityName?: string;
    contactEmail?: string;
    phone?: string;
    address?: string;
    basePricePerHour?: number;
    dpPercentage?: number;
    allowCancellation?: boolean;
    cancellationWindowHours?: number;
}
