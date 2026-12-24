import type { Metadata } from "next";
import { AuthShell, LoginForm } from "@/components/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your StudyMate account to manage your academic tasks.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ setup?: string }>;
}) {
  const params = await searchParams;
  const setupRequired =
    params.setup === "required" || !isSupabaseConfigured();

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your StudyMate account to check deadlines and manage tasks."
      footerText="Don't have an account yet?"
      footerLinkLabel="Create one"
      footerLinkHref="/register"
    >
      <LoginForm setupRequired={setupRequired} />
    </AuthShell>
  );
}
