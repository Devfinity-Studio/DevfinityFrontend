import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Run with node --env-file=.env.local scripts/migrate-dodo-schema.mjs');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

async function migrateDodoSchema() {
  console.log('🔄 Checking and updating Neon Postgres "user" table for Dodo Payments...');

  await sql`
    ALTER TABLE "user" 
    ADD COLUMN IF NOT EXISTS "dodoCustomerId" TEXT;
  `;
  console.log('✓ Added/Verified "dodoCustomerId" column on "user" table');

  // Also query user columns to confirm
  const columns = await sql`
    SELECT column_name, data_type 
    FROM information_schema.columns 
    WHERE table_name = 'user' 
    ORDER BY ordinal_position;
  `;
  console.log('Current "user" columns:', columns.map(c => `${c.column_name} (${c.data_type})`));
  console.log('🚀 Dodo Payments schema migration complete on Neon Development branch!');
}

migrateDodoSchema().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
