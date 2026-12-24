import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Calendar, LogOut, Mail, ShieldCheck } from "lucide-react";
import { CategoryManager, ProfileForm } from "@/components/profile";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { logoutAction } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase/server";
import { formatShortDate } from "@/lib/utils";
import type { Category } from "@/types/database";

export const metadata: Metadata = {
  title: "Profile",
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: profile }, { data: categoryRows }] = await Promise.all([
    supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name", { ascending: true }),
  ]);

  const fullName =
    profile?.full_name ??
    (typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : null) ??
    user.email?.split("@")[0] ??
    "Student";

  const categories = (categoryRows ?? []) as Category[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26] sm:text-4xl">
          Profile &amp; Settings
        </h1>
        <p className="mt-1 text-sm text-[#536661]">
          Manage your student profile, academic categories, and account session.
        </p>
      </div>

      {/* Account Overview Card */}
      <Card>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={fullName} size="lg" />
            <div className="space-y-1 min-w-0">
              <h2 className="text-xl font-bold text-slate-900 truncate">
                {fullName}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-sm text-slate-500 truncate">
                <Mail className="h-4 w-4 shrink-0 text-slate-400" />
                {user.email}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Joined{" "}
                  {formatShortDate(profile?.created_at ?? user.created_at)}
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  RLS Protected Account
                </span>
              </div>
            </div>
          </div>

          <form action={logoutAction}>
            <Button
              type="submit"
              variant="outline"
              leftIcon={<LogOut className="h-4 w-4" />}
              className="w-full sm:w-auto text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              Log Out
            </Button>
          </form>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProfileForm initialFullName={fullName} email={user.email ?? ""} />
        <CategoryManager initialCategories={categories} />
      </div>

      {/* Account Info Card */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Read-only authentication metadata stored in Supabase Auth.
            </CardDescription>
          </div>
        </CardHeader>
        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-3.5">
            <dt className="text-xs font-medium text-slate-500">User ID</dt>
            <dd className="mt-1 font-mono text-xs text-slate-800 break-all">
              {user.id}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <dt className="text-xs font-medium text-slate-500">
              Email Verification
            </dt>
            <dd className="mt-1 font-medium text-slate-800">
              {user.email_confirmed_at ? "Verified" : "Pending Verification"}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-3.5">
            <dt className="text-xs font-medium text-slate-500">
              Last Sign In
            </dt>
            <dd className="mt-1 font-medium text-slate-800">
              {user.last_sign_in_at
                ? formatShortDate(user.last_sign_in_at)
                : "Current Session"}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}
