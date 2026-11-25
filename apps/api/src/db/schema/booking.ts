import {
    pgTable,
    uuid,
    text,
    integer,
    timestamp,
    pgEnum,
} from "drizzle-orm/pg-core";
import { user } from "./user.js";
import { timeSlot } from "./time-slot.js";

export const paymentSchemaEnum = pgEnum("payment_schema", ["full", "dp"]);

export const bookingStatusEnum = pgEnum("booking_status", [
    "pending",
    "confirmed",
    "completed",
    "cancelled",
]);

export const bookingSourceEnum = pgEnum("booking_source", [
    "online",
    "offline",
]);

export const booking = pgTable("booking", {
    id: uuid("id").primaryKey().defaultRandom(),
    bookingCode: text("booking_code").notNull().unique(),
    userId: uuid("user_id").references(() => user.id, { onDelete: "set null" }),
    timeSlotId: uuid("time_slot_id")
        .notNull()
        .references(() => timeSlot.id),
    customerName: text("customer_name").notNull(),
    customerPhone: text("customer_phone").notNull(),
    customerEmail: text("customer_email"),
    paymentSchema: paymentSchemaEnum("payment_schema").notNull().default("full"),
    totalAmount: integer("total_amount").notNull(),
    discountAmount: integer("discount_amount").notNull().default(0),
    amountDue: integer("amount_due").notNull(),
    dpAmount: integer("dp_amount"),
    status: bookingStatusEnum("status").notNull().default("pending"),
    source: bookingSourceEnum("source").notNull().default("online"),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
