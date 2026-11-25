const { Client } = require('pg');

async function run() {
    const email = process.argv[2] || 'login@assayed.com';
    const client = new Client({ connectionString: 'postgresql://minsoc:minsoc123@localhost:5432/minsoc_db' });

    await client.connect();
    console.log(`Setting role to super_admin for: ${email}`);

    const res = await client.query("UPDATE \"user\" SET role = 'super_admin' WHERE email = $1 RETURNING *", [email]);

    if (res.rows.length > 0) {
        console.log('✅ Success! User updated:', res.rows[0].email);
    } else {
        console.log('❌ User not found. Please create an account in the app first.');
    }
    await client.end();
}

run().catch(console.error);
