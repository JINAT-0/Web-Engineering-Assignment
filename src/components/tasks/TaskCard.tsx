"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  AlertCircle,
  Folder,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PriorityBadge } from "./PriorityBadge";
import { StatusBadge } from "./StatusBadge";
import {
  cn,
  formatDeadline,
  formatRelativeDeadline,
  isTaskOverdue,
} from "@/lib/utils";
import type { TaskWithCategory } from "@/types/database";

export interface TaskCardProps {
  task: TaskWithCategory;
  onToggleComplete: (task: TaskWithCategory) => void;
  onDeleteRequest: (task: TaskWithCategory) => void;
  isUpdating?: boolean;
}

export function TaskCard({
  task,
  onToggleComplete,
  onDeleteRequest,
  isUpdating = false,
}: TaskCardProps) {
  const isCompleted = task.status === "Completed";
  const overdue = isTaskOverdue(task);

  return (
    <Card
      padding="sm"
      className={cn(
        "p-5 transition-all hover:shadow-md",
        overdue && "border-red-200/90 bg-red-50/15",
        isCompleted && "bg-slate-50/60"
      )}
    >
      <div className="flex items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggleComplete(task)}
          disabled={isUpdating}
          aria-label={
            isCompleted
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          title={isCompleted ? "Mark as pending" : "Mark as completed"}
          className={cn(
            "mt-0.5 shrink-0 rounded-full p-0.5 transition-colors cursor-pointer disabled:opacity-50",
            isCompleted
              ? "text-emerald-600 hover:text-emerald-700"
              : "text-[#B6C8BE] hover:text-[#0E7C66]"
          )}
        >
          {isCompleted ? (
            <CheckCircle2 className="h-5.5 w-5.5" />
          ) : (
            <Circle className="h-5.5 w-5.5" />
          )}
        </button>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3
                className={cn(
                  "text-base font-semibold text-slate-900 break-words",
                  isCompleted && "line-through text-slate-500"
                )}
              >
                {task.title}
              </h3>
              {task.description && (
                <p className="mt-1 text-sm text-slate-600 line-clamp-2 whitespace-pre-line">
                  {task.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <Link
                href={`/tasks/edit/${task.id}`}
                aria-label={`Edit "${task.title}"`}
                className="rounded-lg p-2 text-[#667872] transition-colors hover:bg-[#E6F2ED] hover:text-[#0E7C66]"
              >
                <Pencil className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => onDeleteRequest(task)}
                disabled={isUpdating}
                aria-label={`Delete "${task.title}"`}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
            {task.categories?.name && (
              <Badge variant="neutral">
                <Folder className="h-3 w-3 text-slate-400" aria-hidden="true" />
                {task.categories.name}
              </Badge>
            )}
            {overdue && (
              <Badge variant="danger">
                <AlertCircle className="h-3 w-3" aria-hidden="true" />
                Overdue
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{formatDeadline(task.deadline)}</span>
            </span>
            <span
              className={cn(
                "font-medium",
                overdue
                  ? "text-red-600"
                  : isCompleted
                  ? "text-emerald-600"
                  : "text-slate-500"
              )}
            >
              {isCompleted ? "Completed" : formatRelativeDeadline(task.deadline)}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
