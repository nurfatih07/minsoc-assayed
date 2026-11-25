import {
    pgTable,
    uuid,
    text,
    timestamp,
    pgEnum,
} from "drizzle-orm/pg-core";
import { booking } from "./booking.js";
import { user } from "./user.js";

export const paymentMethodEnum = pgEnum("payment_method", [
    "bank_transfer",
    "qris",
    "cash",
    "card",
    "mobile_transfer",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
    "pending",
    "approved",
    "rejected",
]);

export const payment = pgTable("payment", {
    id: uuid("id").primaryKey().defaultRandom(),
    bookingId: uuid("booking_id")
        .notNull()
        .references(() => booking.id, { onDelete: "cascade" })
        .unique(),
    method: paymentMethodEnum("method"),
    proofImageUrl: text("proof_image_url"),
    status: paymentStatusEnum("status").notNull().default("pending"),
    rejectionReason: text("rejection_reason"),
    verifiedBy: uuid("verified_by").references(() => user.id, {
        onDelete: "set null",
    }),
    verifiedAt: timestamp("verified_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
