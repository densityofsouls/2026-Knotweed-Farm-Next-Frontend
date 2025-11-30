
const BASE_URL = 'https://app.alleaves.com';
const USERNAME = 'destinyofsouls@alleaves.com';
const PASSWORD = 'Pa55word!';

async function testOrderEndpoints() {
  console.log('Testing AllLeaves Order API endpoints...\n');

  const authRes = await fetch(`${BASE_URL}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: USERNAME, password: PASSWORD })
  });

  const authData = await authRes.json();
  const token = authData.token || authData.access_token;

  const customerId = 1000;
  const orderId = 1004;
  const endpoints = [
    `/api/order`,
    `/api/order/${orderId}`,
    `/api/orders`,
    `/api/customer/${customerId}/order`,
    `/api/customer/${customerId}/orders`,
    `/api/order/customer/${customerId}`,
    `/api/order/search`,
  ];

  for (const endpoint of endpoints) {
    console.log(`Testing: ${endpoint}`);
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      console.log(`  Status: ${res.status}`);
      if (res.ok) {
        const data = await res.json();
        console.log(`  Response: ${JSON.stringify(data).substring(0, 200)}...`);
      }
    } catch (error) {
      console.log(`  Error: ${error.message}`);
    }
    console.log('');
  }

  console.log('\nTrying POST to /api/order/search with customer filter...');
  try {
    const res = await fetch(`${BASE_URL}/api/order/search`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id_customer: customerId })
    });
    console.log(`  Status: ${res.status}`);
    if (res.ok) {
      const data = await res.json();
      console.log(`  Orders found: ${Array.isArray(data) ? data.length : 'Unknown'}`);
      if (Array.isArray(data) && data.length > 0) {
        console.log(`  First order: ${JSON.stringify(data[0], null, 2).substring(0, 500)}`);
      }
    }
  } catch (error) {
    console.log(`  Error: ${error.message}`);
  }
}

testOrderEndpoints();
