import { randomInt } from "crypto";

/**
 * Generate a booking code in the format ASY-XXXXX (5 digit zero-padded number)
 */
export function generateBookingCode(): string {
    const num = randomInt(10000, 99999);
    return `ASY-${num.toString().padStart(5, "0")}`;
}
