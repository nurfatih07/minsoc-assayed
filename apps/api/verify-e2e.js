async function runValidation() {
    console.log("⚽️ Starting End-to-End Validation...");
    const url = 'http://localhost:3001/api/auth';

    try {
        let res = await fetch(`${url}/sign-up/email`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Origin': 'http://localhost:5173' },
            body: JSON.stringify({ name: 'E2E Tester', email: `e2e_${Date.now()}@assayed.com`, password: 'password123' })
        });

        if (!res.ok) {
            console.log("FAILED SIGN UP", await res.text());
            return;
        }

        const setCookie = res.headers.get('set-cookie');
        console.log("Cookie:", setCookie);

        res = await fetch(`${url}/get-session`, {
            method: 'GET',
            headers: {
                'Cookie': setCookie,
                'Origin': 'http://localhost:5173'
            }
        });

        if (!res.ok) {
            console.log("FAILED GET SESSION");
            console.log(res.status);
            console.log(await res.text());
            return;
        }

        const sessionData = await res.json();
        console.log("✅ Active Session:", sessionData.user.email);

    } catch (err) {
        console.log("CAUGHT ERROR:", err.message);
    }
}

runValidation();
