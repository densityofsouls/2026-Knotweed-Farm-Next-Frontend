
const BASE_URL = 'https://app.alleaves.com';
const USERNAME = 'destinyofsouls@alleaves.com';
const PASSWORD = 'Pa55word!';

async function testOrderList() {
  const authRes = await fetch(`${BASE_URL}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: USERNAME, password: PASSWORD })
  });

  const authData = await authRes.json();
  const token = authData.token || authData.access_token;

  console.log('Getting all orders...\n');
  const res = await fetch(`${BASE_URL}/api/order`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  const orders = await res.json();
  console.log(`Total orders: ${orders.length}`);

  const customerOrders = orders.filter(o => o.id_customer === 1000);
  console.log(`\nOrders for customer 1000: ${customerOrders.length}`);

  if (customerOrders.length > 0) {
    console.log('\nFirst order for customer 1000:');
    console.log(JSON.stringify(customerOrders[0], null, 2));
  }

  const uniqueCustomers = [...new Set(orders.map(o => o.id_customer))];
  console.log(`\nUnique customers with orders: ${uniqueCustomers.length}`);
  console.log('Sample customer IDs:', uniqueCustomers.slice(0, 10));
}

testOrderList();
