import type { DashboardStats, Task, TaskWithCategory } from "@/types/database";

export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export function isTaskOverdue(
  task: Pick<Task, "deadline" | "status">,
  referenceDate: Date = new Date()
): boolean {
  if (task.status === "Completed") return false;
  return new Date(task.deadline).getTime() < referenceDate.getTime();
}

export function computeDashboardStats(
  tasks: Array<Pick<Task, "deadline" | "status">>
): DashboardStats {
  const now = new Date();
  let pending = 0;
  let inProgress = 0;
  let completed = 0;
  let overdue = 0;

  for (const task of tasks) {
    if (task.status === "Completed") {
      completed += 1;
    } else if (task.status === "In Progress") {
      inProgress += 1;
    } else {
      pending += 1;
    }

    if (isTaskOverdue(task, now)) {
      overdue += 1;
    }
  }

  const total = tasks.length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    pending,
    inProgress,
    completed,
    overdue,
    completionRate,
  };
}

export function formatDeadline(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Invalid date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Invalid date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatRelativeDeadline(isoDate: string): string {
  const target = new Date(isoDate);
  if (Number.isNaN(target.getTime())) return "Invalid date";

  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  const diffHours = Math.round(diffMs / (1000 * 60 * 60));
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffMs < 0) {
    const absHours = Math.abs(diffHours);
    if (absHours < 1) return "Overdue just now";
    if (absHours < 24) return `Overdue by ${absHours}h`;
    const absDays = Math.abs(diffDays);
    return `Overdue by ${absDays}d`;
  }

  if (diffHours < 1) return "Due in < 1h";
  if (diffHours < 24) return `Due in ${diffHours}h`;
  if (diffDays === 1) return "Due tomorrow";
  if (diffDays <= 7) return `Due in ${diffDays} days`;
  return formatShortDate(isoDate);
}

/** Convert an ISO timestamp string into a value suitable for <input type="datetime-local" /> */
export function toDateTimeLocalValue(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getDefaultDeadlineInput(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  date.setHours(23, 59, 0, 0);
  return toDateTimeLocalValue(date.toISOString());
}

export function getUpcomingDeadlines(
  tasks: TaskWithCategory[],
  limit = 5
): TaskWithCategory[] {
  return [...tasks]
    .filter((t) => t.status !== "Completed")
    .sort(
      (a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    )
    .slice(0, limit);
}

export function getRecentTasks(
  tasks: TaskWithCategory[],
  limit = 5
): TaskWithCategory[] {
  return [...tasks]
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
    .slice(0, limit);
}
