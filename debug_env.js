require('dotenv').config();
require('dotenv').config({ path: '.env.local' });

console.log('DATABASE_URL:', JSON.stringify(process.env.DATABASE_URL));
if (process.env.DATABASE_URL && process.env.DATABASE_URL.startsWith('file:')) {
    console.log('Protocol check: OK');
} else {
    console.log('Protocol check: FAILED');
}
