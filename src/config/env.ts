/**
 * Centralized frontend environment configuration.
 *
 * Security note:
 * Only variables prefixed with `VITE_` are exposed to browser code by Vite.
 * Never store a Supabase service-role key or private backend secret in VITE_*.
 */

function normalizeBaseUrl(rawUrl: string | undefined): string {
  if (!rawUrl) {
    return '';
  }
  return rawUrl.trim().replace(/\/+$/, '');
}

function readEnv(value: string | undefined): string {
  return value ? value.trim() : '';
}

export const APP_CONFIG = {
  apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_API_URL),
  supabaseUrl: normalizeBaseUrl(import.meta.env.VITE_SUPABASE_URL),
  supabaseAnonKey: readEnv(import.meta.env.VITE_SUPABASE_ANON_KEY),
  supabaseStorageBucket:
    readEnv(import.meta.env.VITE_SUPABASE_STORAGE_BUCKET) || 'crop-images',
  requestTimeoutMs: 20_000,
} as const;

export const isApiConfigured = APP_CONFIG.apiBaseUrl.length > 0;

export const isSupabaseConfigured =
  APP_CONFIG.supabaseUrl.length > 0 && APP_CONFIG.supabaseAnonKey.length > 0;
