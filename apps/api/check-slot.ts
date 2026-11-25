import { db } from "./src/db/index.js";
import { timeSlot } from "./src/db/schema/index.js";
import { eq, or } from "drizzle-orm";

async function main() {
    const slots = await db.select().from(timeSlot).where(
        or(
            eq(timeSlot.date, "2026-08-21"),
            eq(timeSlot.startTime, "13:00:00")
        )
    );
    console.log(slots.find(s => s.date === "2026-08-21" && s.startTime === "13:00:00"));
    process.exit(0);
}

main();
