import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface CustomerProfile {
  id: string;
  id_customer_allleaves: number | null;
  email: string;
  name_first: string | null;
  name_last: string | null;
  phone: string | null;
  created_at: string;
  updated_at: string;
}
