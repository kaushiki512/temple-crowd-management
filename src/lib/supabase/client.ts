import { createBrowserClient } from "@supabase/ssr";

/**
 * Use this in Client Components (forms, buttons, hooks).
 * Reads/writes the auth session via cookies (refreshed by middleware).
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Copy .env.example to .env.local in the project root.",
    );
  }

  return createBrowserClient(url, key);
}
