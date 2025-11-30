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

    if (req.method === 'POST' && action === 'search') {
      const filters = await req.json();
      const body: any = {
        is_adult_use: true,
        has_available_inventory: true,
        include_media: true,
      };

      if (config.locationId) {
        body.id_location = parseInt(config.locationId);
      }

      Object.assign(body, filters);

      const response = await fetchAllLeaves('/api/inventory/search', {
        method: 'POST',
        body: JSON.stringify(body),
      });

      const data = Array.isArray(response) 
        ? { data: response, total_rows: response.length }
        : response;

      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'GET' && action === 'product') {
      const id = url.searchParams.get('id');
      if (!id) {
        return new Response(JSON.stringify({ error: 'Product ID required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const data = await fetchAllLeaves(`/api/inventory/item/${id}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'GET' && action === 'item-group') {
      const id = url.searchParams.get('id');
      if (!id) {
        return new Response(JSON.stringify({ error: 'Item group ID required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const data = await fetchAllLeaves(`/api/inventory/item-group/${id}`);
      return new Response(JSON.stringify(data), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (req.method === 'GET' && action === 'batches') {
      const idItem = url.searchParams.get('id_item');
      if (!idItem) {
        return new Response(JSON.stringify({ error: 'Item ID required' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const body = {
        id_item: parseInt(idItem),
        id_location: parseInt(config.locationId),
        has_available_inventory: true,
      };

      const response = await fetchAllLeaves('/api/inventory/search', {
        method: 'POST',
        body: JSON.stringify(body),
      });

      let batches = [];
      if (Array.isArray(response) && response.length > 0) {
        const item = response[0];
        if (item.inventory_batches && Array.isArray(item.inventory_batches)) {
          batches = item.inventory_batches;
        } else {
          batches = [{
            id_batch: item.id_batch || null,
            id_area: item.id_area || null,
            qty_available: item.qty_available || 0
          }];
        }
      }

      return new Response(JSON.stringify(batches), {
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