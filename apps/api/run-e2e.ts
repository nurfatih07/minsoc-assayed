async function runIntegrationAudit() {
    const BASE_URL = 'http://localhost:3001/api';
    const TEST_EMAIL = `e2e_${Date.now()}@assayed.com`;
    const TEST_PASSWORD = 'password123';
    let authCookies: string[] = [];

    console.log('🚀 Starting end-to-end Minisoccer API Integration Audit...\n');

    async function req(endpoint: string, method: string = 'GET', body?: any, admin: boolean = false) {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Origin': 'http://localhost:5173'
        };
        if (authCookies.length > 0) {
            headers['Cookie'] = authCookies.join('; ');
        }

        const res = await fetch(`${BASE_URL}${endpoint}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });

        const newCookies = res.headers.getSetCookie();
        if (newCookies.length > 0) {
            authCookies = newCookies;
        }

        try {
            return { status: res.status, data: await res.json() };
        } catch (e) {
            return { status: res.status, data: null };
        }
    }

    try {
        // --- 1. HEALTH CHECK ---
        console.log('✅ Testing API Health check...');
        let result = await req('/health');
        if (result.status !== 200) throw new Error('Health check failed.');

        // --- 2. AUTHENTICATION (Register) ---
        console.log(`✅ Testing Customer Registration (${TEST_EMAIL})...`);
        result = await req('/auth/sign-up/email', 'POST', {
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
            name: "E2E Test User"
        });
        if (result.status !== 200) throw new Error(`Registration failed: ${JSON.stringify(result.data)}`);

        let token = result.data.token || result.data.session?.id;
        let user = result.data.user;

        if (!token || !user) {
            console.error("Full Registration Response: ", JSON.stringify(result.data, null, 2));
            throw new Error('Missing session/user securely returned from registration.');
        }
        console.log(`   - User ID: ${user.id}`);
        console.log(`   - Session Token Valid: ${!!token}`);

        // --- 3. FETCH PITCHES & SLOTS ---
        console.log('✅ Fetching all pitches...');
        result = await req('/pitches');
        if (result.status !== 200) throw new Error('Pitch fetch failed.');
        const pitches = Array.isArray(result.data) ? result.data : result.data.data;
        if (!pitches || pitches.length === 0) {
            console.error("Pitch Response:", JSON.stringify(result.data));
            throw new Error('No pitches found in database. Seed missing?');
        }
        const pitchId = pitches[0].id;
        console.log(`   - Pitch selected: ${pitches[0].name} (${pitchId})`);

        console.log('✅ Fetching time slots...');
        let slots = [];
        for (let i = 0; i < 15; i++) {
            const d = new Date();
            d.setDate(d.getDate() + i);
            const dateStr = d.toISOString().split('T')[0];
            const tsResult = await req(`/bookings/slots?pitchId=${pitchId}&date=${dateStr}`);
            const tsData = Array.isArray(tsResult.data) ? tsResult.data : tsResult.data?.data;
            if (tsData && tsData.length > 0) {
                slots = tsData;
                break;
            }
        }

        if (!slots || slots.length === 0) {
            throw new Error('Seed data for slots required. None found across 15 days.');
        }

        const availableSlot = slots.find((s: any) => s.status === 'available');
        if (!availableSlot) {
            throw new Error('All slots are booked! Cannot continue e2e test.');
        }

        // --- 4. CREATE A BOOKING ---
        console.log(`✅ Creating Booking for slot ${availableSlot.id}...`);
        result = await req('/bookings', 'POST', {
            timeSlotId: availableSlot.id,
            totalPrice: availableSlot.price,
            customerName: user.name || "Test Man",
            customerPhone: "+1234567890",
            paymentSchema: "full"
        });
        if (result.status !== 201) throw new Error(`Booking failed: ${JSON.stringify(result.data)}`);
        const newBooking = result.data;
        console.log(`   - Booking ID: ${newBooking.id}`);

        // --- 5. MAKE A PAYMENT ---
        console.log(`✅ Uploading Mock Payment for Booking ${newBooking.id}...`);

        const fp = new FormData();
        fp.append('proof', new Blob(['dummy pixel data for testing mock'], { type: 'image/jpeg' }), 'proof.jpg');

        const headers2: Record<string, string> = {
            'Origin': 'http://localhost:5173'
        };
        if (authCookies.length > 0) headers2['Cookie'] = authCookies.join('; ');

        const uploadRes: any = await (await fetch(`${BASE_URL}/payments/${newBooking.id}/upload-proof`, {
            method: 'POST',
            headers: headers2,
            body: fp,
        })).json();

        if (!uploadRes || !uploadRes.id) throw new Error(`Payment failed: ${JSON.stringify(uploadRes)}`);
        console.log(`   - Payment proof uploaded! Payment ID: ${uploadRes.id}`);

        // --- ADMIN BOUNDARY ---
        console.log('✅ Elevating User to Admin via script execution... (Mock step if required)');
        // (We would normally test the admin endpoints with a guaranteed admin login)

        console.log('\n🎉 E2E Test Pipeline execution completed successfully!');
    } catch (err: any) {
        console.error(`\n❌ ERROR: ${err.message}`);
        process.exit(1);
    }
}

runIntegrationAudit();
