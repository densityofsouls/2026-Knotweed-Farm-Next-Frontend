
const BASE_URL = 'https://app.alleaves.com';
const USERNAME = 'destinyofsouls@alleaves.com';
const PASSWORD = 'Pa55word!';

async function testCustomerAPI() {
  console.log('Testing AllLeaves Customer & Order API...\n');

  try {
    console.log('1. Authenticating...');
    const authRes = await fetch(`${BASE_URL}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: USERNAME, password: PASSWORD })
    });

    if (!authRes.ok) {
      throw new Error(`Auth failed: ${authRes.status}`);
    }

    const authData = await authRes.json();
    const token = authData.token || authData.access_token;
    console.log('✓ Authentication successful\n');

    const testCustomerId = 1000;

    console.log(`2. Testing GET /api/customer/${testCustomerId}...`);
    const customerRes = await fetch(`${BASE_URL}/api/customer/${testCustomerId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log(`   Status: ${customerRes.status}`);
    if (customerRes.ok) {
      const customer = await customerRes.json();
      console.log('   Customer Data:', JSON.stringify(customer, null, 2));
    } else {
      const errorText = await customerRes.text();
      console.log('   Error:', errorText);
    }
    console.log('');

    console.log(`3. Testing GET /api/customer/${testCustomerId}/orders...`);
    const ordersRes = await fetch(`${BASE_URL}/api/customer/${testCustomerId}/orders`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log(`   Status: ${ordersRes.status}`);
    if (ordersRes.ok) {
      const orders = await ordersRes.json();
      console.log(`   Found ${Array.isArray(orders) ? orders.length : 'N/A'} orders`);
      if (Array.isArray(orders) && orders.length > 0) {
        console.log('   First Order:', JSON.stringify(orders[0], null, 2));

        const testOrderId = orders[0].id_order;
        console.log(`\n4. Testing GET /api/order/${testOrderId}...`);
        const orderDetailRes = await fetch(`${BASE_URL}/api/order/${testOrderId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        console.log(`   Status: ${orderDetailRes.status}`);
        if (orderDetailRes.ok) {
          const orderDetail = await orderDetailRes.json();
          console.log('   Order Detail:', JSON.stringify(orderDetail, null, 2));
        } else {
          const errorText = await orderDetailRes.text();
          console.log('   Error:', errorText);
        }
      }
    } else {
      const errorText = await ordersRes.text();
      console.log('   Error:', errorText);
    }

    console.log('\n5. Trying to list all customers (to find valid IDs)...');
    const customersRes = await fetch(`${BASE_URL}/api/customer`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log(`   Status: ${customersRes.status}`);
    if (customersRes.ok) {
      const customers = await customersRes.json();
      if (Array.isArray(customers) && customers.length > 0) {
        console.log(`   Found ${customers.length} customers`);
        console.log('   First 3 customers:');
        customers.slice(0, 3).forEach(c => {
          console.log(`     - ID: ${c.id_customer}, Email: ${c.email}, Name: ${c.name_first} ${c.name_last}`);
        });
      } else {
        console.log('   Response:', JSON.stringify(customers, null, 2));
      }
    } else {
      const errorText = await customersRes.text();
      console.log('   Error:', errorText);
    }

  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testCustomerAPI();
