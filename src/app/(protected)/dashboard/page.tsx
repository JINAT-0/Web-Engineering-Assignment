import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ListTodo,
  Plus,
} from "lucide-react";
import {
  ProgressOverview,
  RecentTasksList,
  StatCard,
  UpcomingDeadlines,
} from "@/components/dashboard";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import {
  computeDashboardStats,
  getRecentTasks,
  getUpcomingDeadlines,
} from "@/lib/utils";
import type { TaskWithCategory } from "@/types/database";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: profile }, { data: taskRows, error: tasksError }] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user.id)
        .maybeSingle(),
      supabase
        .from("tasks")
        .select("*, categories(id, name)")
        .eq("user_id", user.id)
        .order("deadline", { ascending: true }),
    ]);

  const userName =
    profile?.full_name ??
    (typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : null) ??
    "Student";

  const firstName = userName.split(/\s+/)[0] || userName;
  const tasks = (taskRows ?? []) as TaskWithCategory[];
  const stats = computeDashboardStats(tasks);
  const upcomingDeadlines = getUpcomingDeadlines(tasks, 5);
  const recentTasks = getRecentTasks(tasks, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26] sm:text-4xl">
            Welcome back, <span className="text-[#0E7C66]">{firstName}</span>
          </h1>
          <p className="mt-1 text-sm text-[#536661]">
            Here is your live academic task overview from the database.
          </p>
        </div>

        <Link href="/tasks/add">
          <Button leftIcon={<Plus className="h-4 w-4" />}>Add New Task</Button>
        </Link>
      </div>

      {tasksError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>
            Unable to load tasks from the database: {tasksError.message}
          </span>
        </div>
      )}

      {/* Live Stats Grid */}
      <section
        aria-label="Task statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total Tasks"
          value={stats.total}
          accent="indigo"
          icon={<ListTodo className="h-5 w-5" />}
          helper="All saved tasks"
        />
        <StatCard
          label="Pending Tasks"
          value={stats.pending}
          accent="amber"
          icon={<Clock className="h-5 w-5" />}
          helper={
            stats.inProgress > 0
              ? `${stats.inProgress} in progress`
              : "Awaiting start"
          }
        />
        <StatCard
          label="Completed Tasks"
          value={stats.completed}
          accent="emerald"
          icon={<CheckCircle2 className="h-5 w-5" />}
          helper={`${stats.completionRate}% completion rate`}
        />
        <StatCard
          label="Overdue Tasks"
          value={stats.overdue}
          accent="red"
          icon={<AlertCircle className="h-5 w-5" />}
          helper={stats.overdue > 0 ? "Needs attention" : "Right on schedule"}
        />
      </section>

      {/* Progress & Upcoming Deadlines */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <ProgressOverview stats={stats} />
        </div>
        <div className="lg:col-span-7">
          <UpcomingDeadlines tasks={upcomingDeadlines} />
        </div>
      </section>

      {/* Recent Tasks */}
      <section>
        <RecentTasksList tasks={recentTasks} />
      </section>
    </div>
  );
}
