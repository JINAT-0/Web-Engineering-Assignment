import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell, RegisterForm } from "@/components/auth";
import { getCurrentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a free StudyMate account to organize your university tasks.",
};

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start organizing assignments, deadlines, and exams in minutes."
      footerText="Already have an account?"
      footerLinkLabel="Log in"
      footerLinkHref="/login"
    >
      <RegisterForm />
    </AuthShell>
  );
}
