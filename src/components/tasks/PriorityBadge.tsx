import React from "react";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
import type { TaskPriority } from "@/types/database";

const PRIORITY_VARIANT: Record<TaskPriority, BadgeVariant> = {
  High: "danger",
  Medium: "warning",
  Low: "success",
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <Badge variant={PRIORITY_VARIANT[priority]} dot>
      {priority}
    </Badge>
  );
}
