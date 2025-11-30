import { createClient } from 'npm:@supabase/supabase-js@2.58.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface AllLeavesOrder {
  id_order: number;
  id_customer: number;
  id_status: number;
  status: string;
  complete: boolean;
  items: any[];
  subtotal: number;
  tax: number;
  total: number;
  date_created: string;
  date_updated: string;
  pickup_date: string | null;
  pickup_time: string | null;
  paid_in_full: boolean;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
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
        JSON.stringify({ error: 'Customer profile not found or not linked to AllLeaves' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const allLeavesApiUrl = Deno.env.get('NEXT_PUBLIC_ALLLEAVES_API_URL') || 'https://app.alleaves.com';
    const allLeavesUsername = Deno.env.get('NEXT_PUBLIC_ALLLEAVES_USERNAME');
    const allLeavesPassword = Deno.env.get('NEXT_PUBLIC_ALLLEAVES_PASSWORD');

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

    const ordersResponse = await fetch(
      `${allLeavesApiUrl}/api/order`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (!ordersResponse.ok) {
      throw new Error('Failed to fetch orders from AllLeaves');
    }

    const allOrders: AllLeavesOrder[] = await ordersResponse.json();
    const customerOrders = allOrders.filter(order => order.id_customer === profile.id_customer_allleaves);
    customerOrders.sort((a, b) => new Date(b.date_created).getTime() - new Date(a.date_created).getTime());

    return new Response(
      JSON.stringify({ orders: customerOrders }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in get-customer-orders:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
