import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell, LoginForm } from "@/components/auth";
import { getCurrentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your StudyMate account to manage your academic tasks.",
};

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your StudyMate account to check deadlines and manage tasks."
      footerText="Don't have an account yet?"
      footerLinkLabel="Create one"
      footerLinkHref="/register"
    >
      <LoginForm />
    </AuthShell>
  );
}
