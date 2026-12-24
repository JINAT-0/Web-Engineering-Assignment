import React from "react";
import Link from "next/link";
import { CalendarClock, ArrowRight } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { PriorityBadge } from "@/components/tasks/PriorityBadge";
import { Badge } from "@/components/ui/Badge";
import { formatDeadline, formatRelativeDeadline, isTaskOverdue } from "@/lib/utils";
import type { TaskWithCategory } from "@/types/database";

export function UpcomingDeadlines({ tasks }: { tasks: TaskWithCategory[] }) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Upcoming Deadlines</CardTitle>
          <CardDescription>
            Next uncompleted tasks sorted by due date.
          </CardDescription>
        </div>
        <Link
          href="/tasks"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7C66] hover:text-[#0B6654] shrink-0"
        >
          Manage
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardHeader>

      {tasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-8 text-center">
          <CalendarClock className="mx-auto h-7 w-7 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            No upcoming deadlines
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            Create a task to keep track of assignments and exams.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {tasks.map((task) => {
            const overdue = isTaskOverdue(task);
            return (
              <li key={task.id} className="py-3 first:pt-0 last:pb-0">
                <Link
                  href={`/tasks/edit/${task.id}`}
                  className="group flex items-start justify-between gap-3 rounded-lg p-1.5 -mx-1.5 transition-colors hover:bg-slate-50"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate text-sm font-medium text-[#112A26] group-hover:text-[#0E7C66]">
                      {task.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{formatDeadline(task.deadline)}</span>
                      {task.categories?.name && (
                        <Badge variant="neutral" className="text-[11px] py-0">
                          {task.categories.name}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <PriorityBadge priority={task.priority} />
                    <span
                      className={
                        overdue
                          ? "text-[11px] font-semibold text-red-600"
                          : "text-[11px] font-medium text-slate-500"
                      }
                    >
                      {formatRelativeDeadline(task.deadline)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
