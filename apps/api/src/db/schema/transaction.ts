import {
    pgTable,
    uuid,
    text,
    integer,
    timestamp,
    pgEnum,
} from "drizzle-orm/pg-core";
import { booking } from "./booking.js";

export const transactionTypeEnum = pgEnum("transaction_type", [
    "income",
    "expense",
]);

export const transactionStatusEnum = pgEnum("transaction_status", [
    "completed",
    "cleared",
    "pending",
]);

export const transaction = pgTable("transaction", {
    id: uuid("id").primaryKey().defaultRandom(),
    transactionCode: text("transaction_code").notNull().unique(),
    bookingId: uuid("booking_id").references(() => booking.id, {
        onDelete: "set null",
    }),
    type: transactionTypeEnum("type").notNull(),
    amount: integer("amount").notNull(),
    description: text("description").notNull(),
    category: text("category").notNull(), // rental, event, equipment, operations, cafeteria
    status: transactionStatusEnum("status").notNull().default("completed"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
