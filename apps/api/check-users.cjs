const { Client } = require('pg');

async function run() {
    const client = new Client({ connectionString: 'postgresql://minsoc:minsoc123@localhost:5432/minsoc_db' });
    await client.connect();
    const res = await client.query('SELECT * FROM "user"');
    console.log('Users:', res.rows.map(u => u.email));
    await client.end();
}

run().catch(console.error);
