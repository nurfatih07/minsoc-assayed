import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { facilitySettings, user } from "../db/schema/index.js";
import { sql } from "drizzle-orm";

export const settingsService = {
    /**
     * Get facility settings (singleton — returns first row or creates default)
     */
    async get() {
        const [settings] = await db.select().from(facilitySettings);
        if (!settings) {
            // Create default settings
            const [created] = await db
                .insert(facilitySettings)
                .values({})
                .returning();
            return created;
        }
        return settings;
    },

    async update(data: Partial<{
        facilityName: string;
        contactEmail: string;
        phone: string;
        address: string;
        basePricePerHour: number;
        dpPercentage: number;
        allowCancellation: boolean;
        cancellationWindowHours: number;
    }>) {
        const current = await this.get();
        const [result] = await db
            .update(facilitySettings)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(facilitySettings.id, current.id))
            .returning();
        return result;
    },

    /**
     * List admin users
     */
    async listAdmins() {
        return db
            .select({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                image: user.image,
                createdAt: user.createdAt,
            })
            .from(user)
            .where(sql`${user.role} IN ('admin', 'super_admin')`);
    },

    /**
     * Update admin role
     */
    async updateAdminRole(
        userId: string,
        role: "admin" | "super_admin" | "customer"
    ) {
        const [result] = await db
            .update(user)
            .set({ role, updatedAt: new Date() })
            .where(eq(user.id, userId))
            .returning({
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            });
        return result;
    },
};
