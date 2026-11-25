import { eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { pitch } from "../db/schema/index.js";

export const pitchService = {
    async findAll() {
        return db.select().from(pitch).where(eq(pitch.isActive, true));
    },

    async findById(id: string) {
        const [result] = await db.select().from(pitch).where(eq(pitch.id, id));
        return result || null;
    },

    async create(data: {
        name: string;
        type: string;
        description?: string;
        pricePerHour: number;
    }) {
        const [result] = await db.insert(pitch).values(data).returning();
        return result;
    },

    async update(
        id: string,
        data: Partial<{
            name: string;
            type: string;
            description: string;
            pricePerHour: number;
            isActive: boolean;
        }>
    ) {
        const [result] = await db
            .update(pitch)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(pitch.id, id))
            .returning();
        return result;
    },

    async softDelete(id: string) {
        return this.update(id, { isActive: false });
    },
};
