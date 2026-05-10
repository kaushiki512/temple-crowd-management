"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const glassCard =
  "rounded-3xl border border-amber-500/15 bg-gradient-to-br from-amber-950/25 via-stone-950/40 to-black/50 p-6 shadow-[0_8px_40px_-12px_rgba(234,88,12,0.18)] backdrop-blur-xl";

export function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const supabase = createClient();
    const origin = window.location.origin;

    const { error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    setMessage(
      "Check your email for a confirmation link (if your project requires email confirmation). You can then log in.",
    );
    router.refresh();
  }

  return (
    <div className={glassCard}>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="signup-email"
            className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
          >
            Email
          </label>
          <input
            id="signup-email"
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
            htmlFor="signup-password"
            className="text-xs font-semibold uppercase tracking-wider text-amber-200/50"
          >
            Password
          </label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-amber-500/20 bg-black/35 px-4 py-3 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-amber-400/40 focus:ring-2 focus:ring-amber-500/30"
            placeholder="At least 6 characters"
          />
          <p className="mt-1 text-xs text-stone-500">
            Use a strong password. Supabase may require email confirmation in
            your dashboard settings.
          </p>
        </div>

        {error ? (
          <p
            className="rounded-xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-100"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        {message ? (
          <p className="rounded-xl border border-amber-500/25 bg-amber-950/30 px-4 py-3 text-sm text-amber-100">
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(251,191,36,0.4),0_12px_40px_-10px_rgba(234,88,12,0.65)] transition hover:shadow-[0_0_0_1px_rgba(254,243,199,0.5),0_16px_48px_-10px_rgba(251,146,60,0.75)] disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>
    </div>
  );
}
