import React from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PriorityBadge } from "@/components/tasks/PriorityBadge";
import { StatusBadge } from "@/components/tasks/StatusBadge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatShortDate } from "@/lib/utils";
import type { TaskWithCategory } from "@/types/database";

export function RecentTasksList({ tasks }: { tasks: TaskWithCategory[] }) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Recent Tasks</CardTitle>
          <CardDescription>
            Your latest created academic tasks and statuses.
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

      {tasks.length === 0 ? (
        <EmptyState
          title="No tasks yet"
          description="Start organizing your coursework by adding your first assignment, lab, or exam."
          action={
            <Link href="/tasks/add">
              <Button size="sm" leftIcon={<Plus className="h-4 w-4" />}>
                Add Your First Task
              </Button>
            </Link>
          }
          className="border-0 bg-slate-50/60 py-8"
        />
      ) : (
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
                <th className="pb-2.5 pr-4">Task</th>
                <th className="pb-2.5 px-3 hidden sm:table-cell">Category</th>
                <th className="pb-2.5 px-3">Deadline</th>
                <th className="pb-2.5 px-3 hidden md:table-cell">Priority</th>
                <th className="pb-2.5 pl-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {tasks.map((task) => (
                <tr
                  key={task.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3 pr-4">
                    <Link
                      href={`/tasks/edit/${task.id}`}
                      className="font-medium text-[#112A26] hover:text-[#0E7C66] line-clamp-1"
                    >
                      {task.title}
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-slate-500 hidden sm:table-cell whitespace-nowrap">
                    {task.categories?.name ?? "Uncategorized"}
                  </td>
                  <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                    {formatShortDate(task.deadline)}
                  </td>
                  <td className="py-3 px-3 hidden md:table-cell">
                    <PriorityBadge priority={task.priority} />
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <StatusBadge status={task.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
