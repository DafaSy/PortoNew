const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;
let browserClientPromise;

export const hasSupabaseBrowserConfig = Boolean(supabaseUrl && supabasePublishableKey);

export const getSupabaseBrowserClient = async () => {
  if (!hasSupabaseBrowserConfig) {
    throw new Error("Supabase belum dikonfigurasi. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY.");
  }
  browserClientPromise ||= import("@supabase/supabase-js").then(({ createClient }) => createClient(supabaseUrl, supabasePublishableKey, {
    auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
  }));
  return browserClientPromise;
};
