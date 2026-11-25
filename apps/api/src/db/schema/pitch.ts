import {
    pgTable,
    uuid,
    text,
    integer,
    boolean,
    timestamp,
} from "drizzle-orm/pg-core";

export const pitch = pgTable("pitch", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    type: text("type").notNull(),
    description: text("description"),
    pricePerHour: integer("price_per_hour").notNull(), // in IDR
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
