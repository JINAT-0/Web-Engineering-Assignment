import type { Metadata } from "next";
import { AuthShell, RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Register",
  description: "Create a free StudyMate account to organize your university tasks.",
};

export default function RegisterPage() {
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
