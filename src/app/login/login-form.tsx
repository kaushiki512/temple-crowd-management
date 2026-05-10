"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const glassCard =
  "rounded-3xl border border-amber-500/15 bg-gradient-to-br from-amber-950/25 via-stone-950/40 to-black/50 p-6 shadow-[0_8px_40px_-12px_rgba(234,88,12,0.18)] backdrop-blur-xl";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const errorParam = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(errorParam);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (signInError) {
      setError(signInError.message);
      return;
    }

    router.refresh();
    router.push("/");
  }

  return (
    <div className={glassCard}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label
            htmlFor="login-password"
            className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
            placeholder="••••••••"
          />
        </div>

        {error ? (
          <p
            className="rounded-xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-100"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_12px_40px_-10px_rgba(234,88,12,0.65)] transition hover:shadow-[0_0_0_1px_rgba(254,243,199,0.5),0_16px_48px_-10px_rgba(251,146,60,0.75)] disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
