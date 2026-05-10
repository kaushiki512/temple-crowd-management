"use client";

import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";

/**
 * Shows Login / Sign up when logged out, or a short email + Logout when logged in.
 * Place this in any navbar (home, book, etc.).
 */
export function AuthNav() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push("/");
  }

  if (loading) {
    return (
      <span className="hidden text-xs text-stone-500 sm:inline sm:text-sm">
        …
      </span>
    );
  }

  if (user) {
    const label = user.email?.split("@")[0] ?? "Account";
    return (
      <div className="flex flex-wrap items-center justify-end gap-2">
        <span
          className="hidden max-w-[140px] truncate text-xs text-amber-200/80 sm:inline sm:max-w-[180px] sm:text-sm"
          title={user.email ?? undefined}
        >
          {label}
        </span>
        <button
          type="button"
          onClick={logout}
          className="rounded-lg border border-amber-500/25 bg-black/25 px-3 py-2 text-xs font-semibold text-amber-50 transition hover:border-amber-400/40 hover:bg-amber-950/30 sm:text-sm"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/login"
        className="rounded-lg px-3 py-2 text-xs font-semibold text-stone-300 transition hover:text-amber-100 sm:text-sm"
      >
        Log in
      </Link>
      <Link
        href="/signup"
        className="rounded-lg border border-amber-500/30 bg-gradient-to-r from-orange-600/90 to-amber-600/90 px-3 py-2 text-xs font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.25),0_8px_24px_-8px_rgba(234,88,12,0.5)] transition hover:border-amber-400/50 sm:text-sm"
      >
        Sign up
      </Link>
    </div>
  );
}
