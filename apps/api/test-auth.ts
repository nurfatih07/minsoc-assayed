import { auth } from './src/auth/index.js';
async function test() {
    try {
        const res = await auth.api.signUpEmail({
            body: { name: 'Test', email: 'test5@test.com', password: 'password123' },
            headers: new Headers({ 'Origin': 'http://localhost:5173' })
        });
        console.log(res);
    } catch (e) {
        console.error('ERROR');
        console.error(e);
    }
    process.exit();
}
test();
