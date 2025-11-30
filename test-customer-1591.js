
const BASE_URL = 'https://app.alleaves.com';
const USERNAME = 'destinyofsouls@alleaves.com';
const PASSWORD = 'Pa55word!';

async function testCustomer1591() {
  console.log('Testing customer ID 1591...\n');

  const authRes = await fetch(`${BASE_URL}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: USERNAME, password: PASSWORD })
  });

  const authData = await authRes.json();
  const token = authData.token || authData.access_token;

  console.log('1. Getting customer details...');
  const customerRes = await fetch(`${BASE_URL}/api/customer/1591`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (customerRes.ok) {
    const customer = await customerRes.json();
    console.log(`   Name: ${customer.name_first} ${customer.name_last}`);
    console.log(`   Email: ${customer.email || 'N/A'}`);
    console.log(`   Phone: ${customer.phone || 'N/A'}`);
    console.log(`   Customer Since: ${customer.customer_since}`);
  } else {
    console.log(`   Error: ${customerRes.status}`);
  }

  console.log('\n2. Getting all orders and filtering for customer 1591...');
  const ordersRes = await fetch(`${BASE_URL}/api/order`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (ordersRes.ok) {
    const allOrders = await ordersRes.json();
    const customerOrders = allOrders.filter(o => o.id_customer === 1591);

    console.log(`   Total orders for customer 1591: ${customerOrders.length}`);

    if (customerOrders.length > 0) {
      console.log('\n   Orders:');
      customerOrders.forEach((order, idx) => {
        console.log(`   ${idx + 1}. Order #${order.id_order}`);
        console.log(`      Date: ${order.date_created}`);
        console.log(`      Status: ${order.complete ? 'Complete' : 'Pending'}`);
        console.log(`      Total: $${order.total.toFixed(2)}`);
        console.log(`      Items: ${order.items?.length || 0}`);
      });
    } else {
      console.log('   No orders found for this customer yet.');
    }
  }
}

testCustomer1591();
