import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/index.js";
import * as schema from "../db/schema/index.js";
import "dotenv/config";
import crypto from "crypto";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: {
            user: schema.user,
            session: schema.session,
            account: schema.account,
            verification: schema.verification,
        },
    }),
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            enabled: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
        },
    },
    user: {
        additionalFields: {
            phone: {
                type: "string",
                required: false,
            },
            role: {
                type: "string",
                required: false,
                defaultValue: "customer",
            },
        },
    },
    advanced: {
        database: {
            generateId: "uuid",
        }
    },
    trustedOrigins: [
        "http://localhost:5173",
        "http://localhost:5174",
        "https://minsoc-web-ecru.vercel.app",
        "https://minsoc-web.vercel.app",
        ...(process.env.FRONTEND_URL ? [process.env.FRONTEND_URL] : [])
    ],
});
