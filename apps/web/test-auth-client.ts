import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient({
    baseURL: "http://localhost:3001",
});

async function run() {
    console.log("Starting sign in via authClient...");
    const timeout = setTimeout(() => {
        console.error("❌ TIMEOUT - CLIENT HUNG FOREVER");
        process.exit(1);
    }, 5000);

    try {
        const result = await authClient.signIn.email({
            email: "e2e_1785786751075@assayed.com",
            password: "password123"
        });
        clearTimeout(timeout);

        if (result.error) {
            console.error("❌ Sign in failed with error:", result.error);
        } else {
            console.log("✅ Sign in SUCCESS:", result.data);
        }
    } catch (e) {
        clearTimeout(timeout);
        console.error("❌ Sign in threw exception:", e);
    }
    process.exit();
}

run();
