import { createClient } from 'npm:@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const url = new URL(req.url);
    const orderId = url.searchParams.get('order_id');

    if (!orderId) {
      return new Response(
        JSON.stringify({ error: 'order_id parameter is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      throw new Error('Missing authorization header');
    }

    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: authHeader },
        },
      }
    );

    const { data: { user }, error: userError } = await supabaseClient.auth.getUser();
    if (userError || !user) {
      throw new Error('Unauthorized');
    }

    const { data: profile, error: profileError } = await supabaseClient
      .from('customer_profiles')
      .select('id_customer_allleaves')
      .eq('id', user.id)
      .maybeSingle();

    if (profileError) {
      throw new Error('Error fetching customer profile');
    }

    if (!profile || !profile.id_customer_allleaves) {
      return new Response(
        JSON.stringify({ error: 'Customer profile not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const allLeavesApiUrl = Deno.env.get('ALLLEAVES_API_URL');
    const allLeavesUsername = Deno.env.get('ALLLEAVES_USERNAME');
    const allLeavesPassword = Deno.env.get('ALLLEAVES_PASSWORD');

    const authResponse = await fetch(`${allLeavesApiUrl}/api/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: allLeavesUsername,
        password: allLeavesPassword,
      }),
    });

    if (!authResponse.ok) {
      throw new Error('AllLeaves authentication failed');
    }

    const authData = await authResponse.json();
    const token = authData.token || authData.access_token;

    const orderResponse = await fetch(
      `${allLeavesApiUrl}/api/order/${orderId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!orderResponse.ok) {
      throw new Error('Failed to fetch order from AllLeaves');
    }

    const order = await orderResponse.json();

    if (order.id_customer !== profile.id_customer_allleaves) {
      return new Response(
        JSON.stringify({ error: 'Unauthorized to view this order' }),
        {
          status: 403,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({ order }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in get-order-detail:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
