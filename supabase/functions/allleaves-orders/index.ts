import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface AllLeavesConfig {
  apiUrl: string;
  username: string;
  password: string;
  locationId: string;
}

let authToken: string | null = null;
let tokenExpiry: number | null = null;

const config: AllLeavesConfig = {
  apiUrl: Deno.env.get('ALLLEAVES_API_URL') || 'https://app.alleaves.com',
  username: Deno.env.get('ALLLEAVES_USERNAME') || '',
  password: Deno.env.get('ALLLEAVES_PASSWORD') || '',
  locationId: Deno.env.get('ALLLEAVES_LOCATION_ID') || '1000',
};

async function authenticate(): Promise<string> {
  if (authToken && tokenExpiry && Date.now() < tokenExpiry) {
    return authToken;
  }

  const response = await fetch(`${config.apiUrl}/api/auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: config.username,
      password: config.password,
    }),
  });

  if (!response.ok) {
    throw new Error(`Authentication failed: ${response.status}`);
  }

  const data = await response.json();
  authToken = data.token || data.access_token || '';
  tokenExpiry = Date.now() + (3600 * 1000);
  return authToken;
}

async function fetchAllLeaves(endpoint: string, options: RequestInit = {}): Promise<any> {
  const token = await authenticate();
  const url = `${config.apiUrl}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers,
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      authToken = null;
      tokenExpiry = null;
      const retryToken = await authenticate();
      const retryResponse = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${retryToken}`,
          ...options.headers,
        },
      });
      if (!retryResponse.ok) {
        throw new Error(`API Error: ${retryResponse.status}`);
      }
      return await retryResponse.json();
    }
    throw new Error(`API Error: ${response.status}`);
  }

  return await response.json();
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const action = url.searchParams.get('action');

    if (req.method === 'POST' && action === 'create') {
      const orderData = await req.json();
      const data = await fetchAllLeaves('/api/order', {
        method: 'POST',
        body: JSON.stringify({
          id_customer: orderData.id_customer,
          id_location: parseInt(config.locationId),
          id_status: 1,
          type: orderData.type || 'retail',
          use_type: orderData.use_type || 'adult',
          auto_apply_discount_exclusions: [],
          delivery_address: null,
          pickup_date: orderData.pickup_date || null,
          pickup_time: orderData.pickup_time || null,
          apply_delivery_fee: null,
          delivery_fee: 0,
          complete: false,
          void: false,
          void_reason: null,
          void_reason_other: null,
          verified: false,
          verified_by: null,
          packed: false,
          packed_by: null,
          scheduled: false,
          scheduled_by: null,
          id_user_working: null,
        }),
      });

      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'POST' && action === 'add-item') {
      const { idOrder, ...itemData } = await req.json();
      if (!idOrder) {
        return new Response(JSON.stringify({ error: 'Order ID required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const data = await fetchAllLeaves(`/api/order/${idOrder}/item`, {
        method: 'POST',
        body: JSON.stringify(itemData),
      });

      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'GET' && action === 'get') {
      const id = url.searchParams.get('id');
      if (!id) {
        return new Response(JSON.stringify({ error: 'Order ID required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const data = await fetchAllLeaves(`/api/order/${id}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'GET' && action === 'list') {
      const data = await fetchAllLeaves('/api/order');
      const orders = Array.isArray(data) ? data : [];
      return new Response(JSON.stringify(orders), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});