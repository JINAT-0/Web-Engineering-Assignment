"use client";

import React, { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { TaskCard } from "./TaskCard";
import { TaskFilters, type TaskFilterState } from "./TaskFilters";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import {
  deleteTaskAction,
  updateTaskStatusAction,
} from "@/lib/actions/tasks";
import { isTaskOverdue } from "@/lib/utils";
import type { Category, TaskWithCategory } from "@/types/database";

const DEFAULT_FILTERS: TaskFilterState = {
  search: "",
  status: "all",
  priority: "all",
  categoryId: "all",
  sortBy: "deadline_asc",
};

export interface TaskListProps {
  initialTasks: TaskWithCategory[];
  categories: Category[];
}

export function TaskList({ initialTasks, categories }: TaskListProps) {
  const router = useRouter();
  const toast = useToast();
  const [tasks, setTasks] = useState<TaskWithCategory[]>(initialTasks);
  const [filters, setFilters] = useState<TaskFilterState>(DEFAULT_FILTERS);
  const [taskToDelete, setTaskToDelete] = useState<TaskWithCategory | null>(
    null
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [isDeleting, startDeleteTransition] = useTransition();

  const filteredTasks = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (query && !task.title.toLowerCase().includes(query)) {
        return false;
      }

      if (filters.status === "Overdue") {
        if (!isTaskOverdue(task)) return false;
      } else if (filters.status !== "all" && task.status !== filters.status) {
        return false;
      }

      if (filters.priority !== "all" && task.priority !== filters.priority) {
        return false;
      }

      if (filters.categoryId === "uncategorized") {
        if (task.category_id !== null) return false;
      } else if (
        filters.categoryId !== "all" &&
        task.category_id !== filters.categoryId
      ) {
        return false;
      }

      return true;
    });

    return filtered.sort((a, b) => {
      if (filters.sortBy === "deadline_asc") {
        return (
          new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
        );
      }
      if (filters.sortBy === "deadline_desc") {
        return (
          new Date(b.deadline).getTime() - new Date(a.deadline).getTime()
        );
      }
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [tasks, filters]);

  const handleToggleComplete = async (task: TaskWithCategory) => {
    const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
    setUpdatingId(task.id);

    const result = await updateTaskStatusAction(task.id, nextStatus);
    setUpdatingId(null);

    if (!result.success) {
      toast.error("Update failed", result.error);
      return;
    }

    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? {
              ...item,
              status: nextStatus,
              updated_at: result.data?.updated_at ?? item.updated_at,
            }
          : item
      )
    );
    toast.success(
      nextStatus === "Completed" ? "Task completed" : "Task reopened",
      result.message
    );
    router.refresh();
  };

  const handleConfirmDelete = () => {
    if (!taskToDelete) return;
    const target = taskToDelete;

    startDeleteTransition(async () => {
      const result = await deleteTaskAction(target.id);
      if (!result.success) {
        toast.error("Delete failed", result.error);
        return;
      }

      setTasks((prev) => prev.filter((item) => item.id !== target.id));
      setTaskToDelete(null);
      toast.success("Task deleted", `"${target.title}" was removed.`);
      router.refresh();
    });
  };

  return (
    <div className="space-y-5">
      <TaskFilters
        filters={filters}
        categories={categories}
        onChange={setFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        resultCount={filteredTasks.length}
        totalCount={tasks.length}
      />

      {tasks.length === 0 ? (
        <EmptyState
          title="You have no academic tasks yet"
          description="Create assignments, exams, labs, or projects to start staying ahead of your deadlines."
          action={
            <Link href="/tasks/add">
              <Button leftIcon={<Plus className="h-4 w-4" />}>
                Add Your First Task
              </Button>
            </Link>
          }
        />
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          title="No matching tasks found"
          description="Try adjusting your search query or clearing your active filters."
          action={
            <Button
              variant="outline"
              onClick={() => setFilters(DEFAULT_FILTERS)}
            >
              Reset Filters
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleComplete}
              onDeleteRequest={setTaskToDelete}
              isUpdating={updatingId === task.id}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Delete task permanently?"
        description={
          taskToDelete
            ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Task"
        isLoading={isDeleting}
      />
    </div>
  );
}
