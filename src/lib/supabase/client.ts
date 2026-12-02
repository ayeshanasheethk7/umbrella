import { createBrowserClient } from '@supabase/ssr';
import type { Database } from './types';
import { SUPABASE_AUTH_COOKIE_NAME, SUPABASE_PROXY_PATH } from './config';

/**
 * Creates a browser-side Supabase client with the Database generic type.
 * Uses same-origin /supabase-proxy in the browser so ISP DNS blocks on *.supabase.co
 * never break sign-in or sign-up ("Failed to fetch"), while sharing the exact auth cookie
 * with Server Components and Middleware.
 * Compliant with Non-negotiable N4 (anon/publishable key only).
 */
export function createClient() {
  const rawSupabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').trim();
  const supabaseUrl =
    typeof window !== 'undefined' && window.location?.origin
      ? `${window.location.origin}${SUPABASE_PROXY_PATH}`
      : rawSupabaseUrl;
  const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();

  return createBrowserClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookieOptions: {
      name: SUPABASE_AUTH_COOKIE_NAME,
    },
  });
}
