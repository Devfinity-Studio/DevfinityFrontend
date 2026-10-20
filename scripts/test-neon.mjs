import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not defined in environment');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

async function testConnection() {
  try {
    const result = await sql`SELECT NOW() as current_time, version() as pg_version;`;
    console.log('✅ Connected successfully to Neon Postgres!');
    console.log('Current Timestamp:', result[0].current_time);
    console.log('Postgres Version:', result[0].pg_version);
  } catch (error) {
    console.error('❌ Neon Connection Failed:', error);
    process.exit(1);
  }
}

testConnection();
