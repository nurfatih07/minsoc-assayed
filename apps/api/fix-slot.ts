import { db } from "./src/db/index.js";
import { timeSlot } from "./src/db/schema/index.js";
import { eq } from "drizzle-orm";

async function main() {
    await db.update(timeSlot)
        .set({ status: "available" })
        .where(eq(timeSlot.id, "d1e12259-32c6-4c6e-8684-639a3a1eb81a"));
    console.log("Reverted slot to available.");
    process.exit(0);
}

main();
