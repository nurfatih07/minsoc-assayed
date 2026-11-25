import { db } from "./index.js";
import {
    user,
    pitch,
    timeSlot,
    booking,
    payment,
    transaction,
    facilitySettings,
} from "./schema/index.js";
import { eq } from "drizzle-orm";
import { generateBookingCode } from "../lib/booking-code.js";
import { generateTransactionCode } from "../lib/transaction-code.js";
import crypto from "crypto";

// Realistic Indonesian names for seed data
const indonesianNames = [
    "Budi Santoso", "Siti Aminah", "Andi Pratama", "Dewi Lestari",
    "Agus Setiawan", "Rini Yuliana", "Eko Prasetyo", "Maya Fitriani",
    "Hendra Wijaya", "Nina Marlina", "Iwan Setiawan", "Anita Sari",
    "Dedi Kusuma", "Ayu Permatasari", "Rizky Dwi", "Dian Novita",
    "Fajar Nugroho", "Wulan Purnamasari", "Bambang Pamungkas", "Fitri Handayani"
];

const generateDateString = (date: Date) => {
    return date.toISOString().split("T")[0];
};

const generateTimeSlots = (pitchId: string, startDate: Date, days: number) => {
    const slots: any[] = [];
    const currentDate = new Date(startDate);

    for (let i = 0; i < days; i++) {
        const dateStr = generateDateString(currentDate);
        // Operational hours: 08:00 - 22:00 (14 slots per day)
        for (let hour = 8; hour < 22; hour++) {
            slots.push({
                pitchId,
                date: dateStr,
                startTime: `${hour.toString().padStart(2, "0")}:00:00`,
                endTime: `${(hour + 1).toString().padStart(2, "0")}:00:00`,
                status: "available", // default status
            });
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }
    return slots;
};

// Simple ID string generator (if UUID is needed and handled differently, but drizzle defaultRandom handles it for inserts.
// However, since we need relations, we'll insert and returning() to get IDs.

async function main() {
    console.log("🌱 Starting database seed...");

    // 1. CLEAR EXISTING DATA (To make it safe to run multiple times)
    console.log("🧹 Clearing old data...");
    await db.delete(transaction);
    await db.delete(payment);
    await db.delete(booking);
    await db.delete(timeSlot);
    await db.delete(facilitySettings);
    await db.delete(pitch);
    await db.delete(user);

    // 2. CREATE FACILITY SETTINGS
    console.log("⚙️ Creating facility settings...");
    await db.insert(facilitySettings).values({
        facilityName: "Assayed Minisoccer",
        contactEmail: "admin@assayed.com",
        phone: "081234567890",
        basePricePerHour: 250000,
        dpPercentage: 50,
        allowCancellation: true,
        cancellationWindowHours: 24,
    });

    // 3. CREATE ADMIN & USERS
    console.log("👥 Creating users...");
    // Note: For authentication to actually work, Better Auth handles hashing. 
    // We will just create raw user records here so the DB has references.
    // In a real scenario, the admin should log in or sign up via Better Auth.
    const [adminUser] = await db.insert(user).values({
        name: "System Admin",
        email: "admin@assayed.com",
        emailVerified: true,
        role: "super_admin",
        createdAt: new Date(),
        updatedAt: new Date(),
    }).returning();

    const customerUsers = await db.insert(user).values(
        indonesianNames.map((name, i) => ({
            name,
            email: `customer${i + 1}@example.com`,
            phone: `081234567${i.toString().padStart(3, "0")}`,
            emailVerified: true,
            role: "customer" as const,
            createdAt: new Date(),
            updatedAt: new Date(),
        }))
    ).returning();

    // 4. CREATE PITCH
    console.log("🏟️  Creating pitch...");
    const [mainPitch] = await db.insert(pitch).values({
        name: "Main Stadium, Sector 4",
        type: "synthetic",
        description: "Premium synthetic grass minisoccer pitch",
        pricePerHour: 250000,
        isActive: true,
    }).returning();

    // 5. GENERATE TIME SLOTS (30 days past, today, 30 days future = 61 days total)
    console.log("📅 Generating time slots...");
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 30);

    const slotData = generateTimeSlots(mainPitch.id, startDate, 61);
    const insertedSlots = await db.insert(timeSlot).values(slotData).returning();

    // 6. CREATE REALISTIC BOOKINGS & TRANSACTIONS
    console.log("📝 Generating realistic bookings...");
    const bookingsToInsert = [];
    const paymentsToInsert = [];
    const transactionsToInsert = [];
    const slotUpdates = [];

    // Pick ~30% of slots randomly to be booked
    const bookedSlots = insertedSlots.filter(() => Math.random() < 0.3);

    for (const slot of bookedSlots) {
        const isPast = new Date(slot.date) < today;
        const isToday = slot.date === generateDateString(today);
        const customer = customerUsers[Math.floor(Math.random() * customerUsers.length)];

        // Determine status logic based on date
        let status = "pending";
        let paymentStatus = "pending";

        if (isPast) {
            status = "completed"; // past bookings are completed
            paymentStatus = "approved";
        } else if (isToday) {
            const statuses = ["pending", "confirmed", "cancelled"];
            status = statuses[Math.floor(Math.random() * statuses.length)];
            if (status === "confirmed") paymentStatus = "approved";
            if (status === "cancelled") paymentStatus = "rejected";
        } else {
            const statuses = ["pending", "confirmed"]; // future bookings
            status = statuses[Math.floor(Math.random() * statuses.length)];
            if (status === "confirmed") paymentStatus = "approved";
        }

        const price = 250000;
        const paymentSchema: "full" | "dp" = Math.random() > 0.5 ? "full" : "dp";
        const dpAmount = paymentSchema === "dp" ? 125000 : null;

        bookingsToInsert.push({
            id: crypto.randomUUID(),
            bookingCode: `ASY-${crypto.randomUUID().slice(0, 5).toUpperCase()}`,
            userId: customer.id,
            timeSlotId: slot.id,
            customerName: customer.name,
            customerPhone: customer.phone || "081234567890",
            customerEmail: customer.email,
            paymentSchema,
            totalAmount: price,
            discountAmount: 0,
            amountDue: price,
            dpAmount,
            status: status as "pending" | "confirmed" | "completed" | "cancelled",
            source: "online" as const,
            createdAt: new Date(slot.date), // fake creation date
            updatedAt: new Date(slot.date),
        });

        slotUpdates.push({
            id: slot.id,
            status: status === "cancelled" ? "available" : (status === "completed" ? "booked" : (status === "confirmed" ? "booked" : "pending"))
        });
    }

    // Batch insert bookings
    let createdBookings = [];
    if (bookingsToInsert.length > 0) {
        // Insert in chunks to avoid pg limits
        const chunkSize = 100;
        for (let i = 0; i < bookingsToInsert.length; i += chunkSize) {
            const chunk = bookingsToInsert.slice(i, i + chunkSize);
            const inserted = await db.insert(booking).values(chunk).returning();
            createdBookings.push(...inserted);
        }
    }

    // Create payments & transactions for those bookings
    for (const b of createdBookings) {
        const isApproved = b.status === "completed" || b.status === "confirmed";
        const isRejected = b.status === "cancelled";

        paymentsToInsert.push({
            bookingId: b.id,
            method: "bank_transfer" as const,
            status: isApproved ? "approved" : (isRejected ? "rejected" : "pending") as any,
            verifiedBy: isApproved ? adminUser.id : null,
            verifiedAt: isApproved ? b.createdAt : null,
            createdAt: b.createdAt,
        });

        if (isApproved) {
            transactionsToInsert.push({
                transactionCode: `TRX-${crypto.randomUUID().slice(0, 5).toUpperCase()}`,
                bookingId: b.id,
                type: "income" as const,
                amount: b.paymentSchema === "dp" ? 125000 : 250000,
                description: `Booking ${b.bookingCode} - ${b.customerName}`,
                category: "rental",
                status: "completed" as const,
                createdAt: b.createdAt,
            });
        }
    }

    // Insert payments in chunks
    if (paymentsToInsert.length > 0) {
        const chunkSize = 100;
        for (let i = 0; i < paymentsToInsert.length; i += chunkSize) {
            const chunk = paymentsToInsert.slice(i, i + chunkSize);
            await db.insert(payment).values(chunk);
        }
    }

    // Insert transactions in chunks
    if (transactionsToInsert.length > 0) {
        const chunkSize = 100;
        for (let i = 0; i < transactionsToInsert.length; i += chunkSize) {
            const chunk = transactionsToInsert.slice(i, i + chunkSize);
            await db.insert(transaction).values(chunk);
        }
    }

    // Generate some random expenses for the past 30 days
    const randomExpenses = [];
    const tempDate = new Date(startDate);
    for (let i = 0; i < 15; i++) {
        tempDate.setDate(tempDate.getDate() + 2); // Every ~2 days
        randomExpenses.push({
            transactionCode: `TRX-${crypto.randomUUID().slice(0, 5).toUpperCase()}`,
            bookingId: null,
            type: "expense" as const,
            amount: Math.floor(Math.random() * 5 + 1) * 50000, // 50k to 250k
            description: ["Cleaning Supplies", "Electricity Token", "Ball Replacement", "Staff Meal"][Math.floor(Math.random() * 4)],
            category: "operational",
            status: "cleared" as const,
            createdAt: new Date(tempDate),
        });
    }
    await db.insert(transaction).values(randomExpenses);

    // Update slots in chunks
    console.log("🔄 Updating slot statuses...");
    for (const s of slotUpdates) {
        await db.update(timeSlot).set({ status: s.status as any }).where(eq(timeSlot.id, s.id));
    }

    console.log(`✅ Seed complete! Inserted ${createdBookings.length} bookings, 1 pitch, 1 admin, 20 customers.`);
    process.exit(0);
}

main().catch((err) => {
    console.error("❌ Seed failed:");
    console.error(err);
    process.exit(1);
});
