import { createClient } from "@supabase/supabase-js";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// For server-side usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// For client-side components — use this in React components
export const createSupabaseClient = () => createClientComponentClient();

export type Translation = {
  id: string;
  user_id: string;
  original_text: string;
  translated_text: string;
  language: string;
  created_at: string;
};

export type UserProfile = {
  id: string;
  email: string;
  created_at: string;
};
