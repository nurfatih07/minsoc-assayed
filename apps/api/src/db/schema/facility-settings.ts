import {
    pgTable,
    uuid,
    text,
    integer,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";

export const facilitySettings = pgTable("facility_settings", {
    id: uuid("id").primaryKey().defaultRandom(),
    facilityName: text("facility_name").notNull().default("Assayed Minisoccer"),
    contactEmail: text("contact_email"),
    phone: text("phone"),
    address: text("address"),
    basePricePerHour: integer("base_price_per_hour").notNull().default(250000), // IDR
    dpPercentage: integer("dp_percentage").notNull().default(50),
    allowCancellation: boolean("allow_cancellation").notNull().default(true),
    cancellationWindowHours: integer("cancellation_window_hours")
        .notNull()
        .default(24),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
