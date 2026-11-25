import {
    pgTable,
    uuid,
    date,
    time,
    timestamp,
    pgEnum,
} from "drizzle-orm/pg-core";
import { pitch } from "./pitch.js";

export const timeSlotStatusEnum = pgEnum("time_slot_status", [
    "available",
    "pending",
    "booked",
    "maintenance",
]);

export const timeSlot = pgTable("time_slot", {
    id: uuid("id").primaryKey().defaultRandom(),
    pitchId: uuid("pitch_id")
        .notNull()
        .references(() => pitch.id, { onDelete: "cascade" }),
    date: date("date").notNull(),
    startTime: time("start_time").notNull(),
    endTime: time("end_time").notNull(),
    status: timeSlotStatusEnum("status").notNull().default("available"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
