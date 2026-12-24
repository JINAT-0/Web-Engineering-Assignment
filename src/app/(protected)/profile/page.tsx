import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Calendar, LogOut, Mail, ShieldCheck } from "lucide-react";
import { CategoryManager, ProfileForm } from "@/components/profile";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { logoutAction } from "@/lib/actions/auth";
import { getCurrentUser } from "@/lib/auth/session";
import { listCategoriesForUser } from "@/lib/db";
import { formatShortDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Profile",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const categories = listCategoriesForUser(user.id);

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
            <Avatar name={user.full_name} size="lg" />
            <div className="space-y-1 min-w-0">
              <h2 className="font-display text-xl font-bold text-[#112A26] truncate">
                {user.full_name}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-sm text-[#536661] truncate">
                <Mail className="h-4 w-4 shrink-0 text-[#8A9B95]" />
                {user.email}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#536661] pt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#8A9B95]" />
                  Joined {formatShortDate(user.created_at)}
                </span>
                <span className="inline-flex items-center gap-1 text-[#0E7C66] font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Protected Account
                </span>
              </div>
            </div>
          </div>

          <form action={logoutAction}>
            <Button
              type="submit"
              variant="outline"
              leftIcon={<LogOut className="h-4 w-4" />}
              className="w-full sm:w-auto text-[#C13427] border-[#F6CCC4] hover:bg-[#FDEEEB] hover:text-[#A82B1F]"
            >
              Log Out
            </Button>
          </form>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ProfileForm initialFullName={user.full_name} email={user.email} />
        <CategoryManager initialCategories={categories} />
      </div>

      {/* Account Info Card */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>
              Read-only account metadata stored in the local SQLite database.
            </CardDescription>
          </div>
        </CardHeader>
        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-xl bg-[#F6F7F4] p-3.5">
            <dt className="text-xs font-medium text-[#536661]">User ID</dt>
            <dd className="mt-1 font-mono text-xs text-[#112A26] break-all">
              {user.id}
            </dd>
          </div>
          <div className="rounded-xl bg-[#F6F7F4] p-3.5">
            <dt className="text-xs font-medium text-[#536661]">
              Database Engine
            </dt>
            <dd className="mt-1 font-semibold text-[#112A26]">
              SQLite (data/studymate.db)
            </dd>
          </div>
          <div className="rounded-xl bg-[#F6F7F4] p-3.5">
            <dt className="text-xs font-medium text-[#536661]">
              Last Sign In
            </dt>
            <dd className="mt-1 font-medium text-[#112A26]">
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
