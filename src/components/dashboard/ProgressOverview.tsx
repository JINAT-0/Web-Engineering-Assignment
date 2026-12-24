import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { DashboardStats } from "@/types/database";

export function ProgressOverview({ stats }: { stats: DashboardStats }) {
  const activeCount = stats.pending + stats.inProgress;

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Task Completion Progress</CardTitle>
          <CardDescription>
            Live progress calculated directly from your saved tasks.
          </CardDescription>
        </div>
        <Link
          href="/tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7C66] hover:text-[#0B6654] shrink-0"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      <div className="space-y-5">
        <ProgressBar
          label={`${stats.completed} of ${stats.total} tasks completed`}
          value={stats.completionRate}
          colorClass="bg-[#0E7C66]"
        />

        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="rounded-xl bg-amber-50/80 border border-amber-100 p-3 text-center">
            <p className="font-display text-xl font-extrabold text-amber-800">{stats.pending}</p>
            <p className="text-xs font-medium text-amber-800/80">Pending</p>
          </div>
          <div className="rounded-xl bg-[#E6F2ED] border border-[#CFE3DA] p-3 text-center">
            <p className="font-display text-xl font-extrabold text-[#0E7C66]">{stats.inProgress}</p>
            <p className="text-xs font-medium text-[#0E7C66]/80">In Progress</p>
          </div>
          <div className="rounded-xl bg-emerald-50/80 border border-emerald-100 p-3 text-center">
            <p className="font-display text-xl font-extrabold text-emerald-700">{stats.completed}</p>
            <p className="text-xs font-medium text-emerald-700/80">Completed</p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          {stats.total === 0
            ? "Add your first assignment or exam to begin tracking your semester."
            : activeCount === 0
            ? "All caught up! Every saved task is marked completed."
            : `You have ${activeCount} active task${activeCount === 1 ? "" : "s"} remaining${
                stats.overdue > 0 ? `, including ${stats.overdue} overdue` : ""
              }.`}
        </p>
      </div>
    </Card>
  );
}
