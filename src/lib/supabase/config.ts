/**
 * Shared Supabase SSR & browser proxy constants
 * Same-origin proxy keeps browser Auth & PostgREST working even if an ISP blocks *.supabase.co DNS.
 */
export const SUPABASE_AUTH_COOKIE_NAME = 'sb-mediqr-auth-token';
export const SUPABASE_PROXY_PATH = '/supabase-proxy';
