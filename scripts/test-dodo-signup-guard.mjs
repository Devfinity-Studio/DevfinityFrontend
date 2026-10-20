import { auth, dodoPayments } from '../src/lib/auth.ts';
import { neon } from '@neondatabase/serverless';

async function testGuardDirectly() {
  console.log('🧪 Starting Direct Atomic Pre-Hook Verification Suite...\n');

  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not configured.');
  }

  const sql = neon(process.env.DATABASE_URL);
  const testEmail = `guard-test-${Date.now()}@devfinity.net`;

  // Clean up any previous test traces
  await sql`DELETE FROM "user" WHERE email LIKE 'guard-test-%';`;
  await sql`DELETE FROM "user" WHERE email LIKE 'conflict-test-%';`;

  console.log(`1️⃣ Test Email: ${testEmail}`);

  // Save original method
  const originalCustomersCreate = dodoPayments.customers.create.bind(dodoPayments.customers);
  const originalCustomersList = dodoPayments.customers.list.bind(dodoPayments.customers);

  // ----------------------------------------------------
  // TEST SCENARIO A: Dodo Payments Fails (Simulated Outage/Rejection)
  // ----------------------------------------------------
  console.log('\n2️⃣ [SCENARIO A] Simulating Dodo Payments Gateway Failure...');
  dodoPayments.customers.list = async () => ({ items: [] });
  dodoPayments.customers.create = async () => {
    throw new Error('SIMULATED_DODO_GATEWAY_OUTAGE_503');
  };

  let errorCaught = null;
  try {
    await auth.api.signUpEmail({
      body: {
        email: testEmail,
        name: 'Failure Test User',
        password: 'Password2026!Secure',
      },
    });
  } catch (err) {
    errorCaught = err;
    console.log(`   ✓ Sign-up rejected with error: ${err.message || err.statusText || err}`);
  }

  if (!errorCaught) {
    throw new Error('Expected sign-up to fail when Dodo failed, but it succeeded!');
  }

  // Verify PostgreSQL: Zero records should exist!
  const rowsAfterFailure = await sql`
    SELECT id, email, name, "dodoCustomerId"
    FROM "user"
    WHERE email = ${testEmail};
  `;

  console.log(`   Database verification: Found ${rowsAfterFailure.length} rows in "user" table.`);
  if (rowsAfterFailure.length === 0) {
    console.log('   ✅ VERIFIED: Zero user rows were inserted into PostgreSQL! The atomic pre-hook protected the database.');
  } else {
    throw new Error(`CRITICAL FAILURE: Orphaned user row was found in database: ${JSON.stringify(rowsAfterFailure)}`);
  }

  // ----------------------------------------------------
  // TEST SCENARIO B: Retry with the Same Email Once Dodo Recovers
  // ----------------------------------------------------
  console.log('\n3️⃣ [SCENARIO B] Restoring Dodo Payments Gateway and Retrying Sign-Up...');
  // Restore live Dodo client
  dodoPayments.customers.create = originalCustomersCreate;
  dodoPayments.customers.list = originalCustomersList;

  let successResult = null;
  try {
    successResult = await auth.api.signUpEmail({
      body: {
        email: testEmail,
        name: 'Recovered User',
        password: 'Password2026!Secure',
      },
    });
    console.log('   ✓ Sign-up succeeded on retry!');
    console.log(`   ✓ User ID: ${successResult.user.id}`);
    console.log(`   ✓ Dodo Customer ID: ${successResult.user.dodoCustomerId}`);
  } catch (err) {
    console.error('   ❌ Retry failed with error:', err);
    throw new Error(`Retry failed! Likely due to conflict: ${err.message}`);
  }

  // Verify PostgreSQL: Exactly 1 record should now exist with dodoCustomerId populated!
  const rowsAfterRecovery = await sql`
    SELECT id, email, name, "dodoCustomerId"
    FROM "user"
    WHERE email = ${testEmail};
  `;

  console.log(`   Database verification: Found ${rowsAfterRecovery.length} rows in "user" table.`);
  if (rowsAfterRecovery.length === 1 && rowsAfterRecovery[0].dodoCustomerId) {
    console.log(`   ✅ VERIFIED: User cleanly created with dodoCustomerId = "${rowsAfterRecovery[0].dodoCustomerId}".`);
  } else {
    throw new Error(`Recovery check failed! Row: ${JSON.stringify(rowsAfterRecovery)}`);
  }

  // Clean up test email from database
  await sql`DELETE FROM "user" WHERE email = ${testEmail};`;
  console.log('\n4️⃣ Cleaned up test record from database.');

  console.log('\n🎉 ALL TESTS PASSED: Unless Dodo account creation succeeds, the customer is NEVER registered in the database, completely preventing conflicts!');
}

testGuardDirectly().catch((err) => {
  console.error('\n❌ Test suite failed:', err);
  process.exit(1);
});
