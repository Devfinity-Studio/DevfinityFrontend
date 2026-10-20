async function testEndToEnd() {
  console.log('Testing End-to-End Sign-Up via Better Auth -> Neon Postgres...');

  const testEmail = `client_${Date.now()}@devfinity.net`;
  const payload = {
    name: 'Devfinity Test Client',
    email: testEmail,
    password: 'SuperSecretPassword123!',
  };

  const response = await fetch('http://localhost:3005/api/auth/sign-up/email', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Origin': 'http://localhost:3005',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  console.log('HTTP Status:', response.status);
  console.log('Response Body:', JSON.stringify(data, null, 2));

  if (response.ok) {
    console.log('✅ User created in Neon Postgres through Better Auth!');
  } else {
    console.error('❌ Failed:', data);
    process.exit(1);
  }
}

testEndToEnd().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
