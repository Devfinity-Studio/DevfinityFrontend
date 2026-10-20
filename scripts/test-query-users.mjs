import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL);

async function inspectDb() {
  console.log('Querying Neon Postgres "user" and "account" tables...');
  const users = await sql`SELECT id, name, email, "createdAt" FROM "user" ORDER BY "createdAt" DESC LIMIT 5;`;
  console.log('Verified Users in Neon Postgres:', users);

  const accounts = await sql`SELECT id, "userId", "providerId" FROM "account" LIMIT 5;`;
  console.log('Verified Accounts in Neon Postgres:', accounts);

  const sessions = await sql`SELECT id, "userId", "expiresAt" FROM "session" LIMIT 5;`;
  console.log('Verified Sessions in Neon Postgres:', sessions);
}

inspectDb().catch(console.error);
