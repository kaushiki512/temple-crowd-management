import { AuthPageShell } from "@/components/auth/auth-page-shell";
import { SignupForm } from "./signup-form";

export default function SignupPage() {
  return (
    <AuthPageShell
      title="Join the fold"
      subtitle="Create an account with email and password. You will use this for darshan booking and future features."
      footerLink={{
        href: "/login",
        label: "Sign in",
        hint: "Already have an account?",
      }}
    >
      <SignupForm />
    </AuthPageShell>
  );
}
