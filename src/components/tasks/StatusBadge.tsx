import React from "react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type { TaskStatus } from "@/types/database";

const STATUS_VARIANT: Record<TaskStatus, BadgeVariant> = {
  Pending: "warning",
  "In Progress": "primary",
  Completed: "success",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>;
}
