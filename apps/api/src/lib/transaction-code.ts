import { randomInt } from "crypto";

let incomeCounter = 0;
let expenseCounter = 0;

/**
 * Generate a transaction code.
 * Income: TRX-XXXX
 * Expense: EXP-XXX
 */
export function generateTransactionCode(
    type: "income" | "expense"
): string {
    if (type === "income") {
        incomeCounter++;
        const num = randomInt(1000, 9999);
        return `TRX-${num}`;
    }
    expenseCounter++;
    const num = randomInt(100, 999);
    return `EXP-${num}`;
}
