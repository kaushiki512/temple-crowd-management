import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/**
 * After email confirmation, Supabase redirects here with ?code=...
 * This exchanges the code for a session and sets auth cookies.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=Could not verify email`);
}
