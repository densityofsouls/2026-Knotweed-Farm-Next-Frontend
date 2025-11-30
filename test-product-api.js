const fetch = require('node-fetch');

const BASE_URL = process.env.ALLLEAVES_API_URL;
const USERNAME = process.env.ALLLEAVES_USERNAME;
const PASSWORD = process.env.ALLLEAVES_PASSWORD;

async function test() {
  // Auth first
  const authRes = await fetch(`${BASE_URL}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: USERNAME, password: PASSWORD })
  });
  
  const authData = await authRes.json();
  const token = authData.token || authData.access_token;
  
  // Try getting product by ID
  const productRes = await fetch(`${BASE_URL}/api/inventory/item/1000`, {
    headers: { 
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  
  const product = await productRes.json();
  console.log('PRODUCT DETAIL:', JSON.stringify(product, null, 2));
}

test().catch(console.error);
