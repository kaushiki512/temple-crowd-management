import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <AuthPageShell
      title="Welcome back"
      subtitle="Sign in with your email and password to access bookings and live crowd tools."
      footerLink={{
        href: "/signup",
        label: "Sign up",
        hint: "New devotee?",
      }}
    >
      <Suspense fallback={<p className="text-center text-stone-500">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </AuthPageShell>
  );
}
