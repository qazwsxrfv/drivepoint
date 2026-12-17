import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://qzvzwsijijiqmzvqoxeul.supabase.co';
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? 'sb_publishable_4fsy3ByEso5SywQH-IHxmQ_BD929ppY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface ServiceRow {
  id: string;
  title: string;
  description: string;
  price: string;
  category: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface LeadRow {
  id: string;
  name: string;
  phone: string;
  service: string;
  comment: string | null;
  created_at: string;
}
