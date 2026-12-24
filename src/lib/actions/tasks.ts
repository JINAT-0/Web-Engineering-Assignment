"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb, getTaskByIdForUser, newId, nowIso } from "@/lib/db";
import { extractFieldErrors, taskSchema } from "@/lib/validations/task";
import type { ActionResult, Task, TaskStatus } from "@/types/database";

function normalizeDeadlineToISO(deadlineInput: string): string {
  return new Date(deadlineInput).toISOString();
}

function assertCategoryBelongsToUser(
  categoryId: string | null,
  userId: string
): boolean {
  if (!categoryId) return true;
  const db = getDb();
  const row = db
    .prepare("SELECT id FROM categories WHERE id = ? AND user_id = ?")
    .get(categoryId, userId);
  return Boolean(row);
}

export async function createTaskAction(
  formData: FormData
): Promise<ActionResult<Task>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to create a task.",
    };
  }

  const parsed = taskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    categoryId: formData.get("categoryId") ?? "",
    deadline: formData.get("deadline"),
    priority: formData.get("priority"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  if (!assertCategoryBelongsToUser(parsed.data.categoryId, user.id)) {
    return {
      success: false,
      error: "Selected category does not belong to your account.",
    };
  }

  const db = getDb();
  const id = newId();
  const now = nowIso();
  const deadline = normalizeDeadlineToISO(parsed.data.deadline);

  try {
    db.prepare(
      `INSERT INTO tasks (id, user_id, category_id, title, description, deadline, priority, status, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      user.id,
      parsed.data.categoryId,
      parsed.data.title,
      parsed.data.description,
      deadline,
      parsed.data.priority,
      parsed.data.status,
      now,
      now
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to create task: ${message}`,
    };
  }

  const created = getTaskByIdForUser(id, user.id);
  revalidatePath("/dashboard");
  revalidatePath("/tasks");

  return {
    success: true,
    message: "Task created successfully.",
    data: created ?? undefined,
  };
}

export async function updateTaskAction(
  taskId: string,
  formData: FormData
): Promise<ActionResult<Task>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to update a task.",
    };
  }

  const parsed = taskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") ?? "",
    categoryId: formData.get("categoryId") ?? "",
    deadline: formData.get("deadline"),
    priority: formData.get("priority"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  if (!assertCategoryBelongsToUser(parsed.data.categoryId, user.id)) {
    return {
      success: false,
      error: "Selected category does not belong to your account.",
    };
  }

  const db = getDb();
  const updatedAt = nowIso();
  const deadline = normalizeDeadlineToISO(parsed.data.deadline);

  try {
    const res = db
      .prepare(
        `UPDATE tasks
         SET category_id = ?, title = ?, description = ?, deadline = ?, priority = ?, status = ?, updated_at = ?
         WHERE id = ? AND user_id = ?`
      )
      .run(
        parsed.data.categoryId,
        parsed.data.title,
        parsed.data.description,
        deadline,
        parsed.data.priority,
        parsed.data.status,
        updatedAt,
        taskId,
        user.id
      );

    if (Number(res.changes) === 0) {
      return {
        success: false,
        error: "Task not found or you do not have permission to edit it.",
      };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to update task: ${message}`,
    };
  }

  const updated = getTaskByIdForUser(taskId, user.id);
  revalidatePath("/dashboard");
  revalidatePath("/tasks");
  revalidatePath(`/tasks/edit/${taskId}`);

  return {
    success: true,
    message: "Task updated successfully.",
    data: updated ?? undefined,
  };
}

export async function updateTaskStatusAction(
  taskId: string,
  status: TaskStatus
): Promise<ActionResult<Task>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to update task status.",
    };
  }

  const db = getDb();
  const updatedAt = nowIso();

  try {
    const res = db
      .prepare(
        "UPDATE tasks SET status = ?, updated_at = ? WHERE id = ? AND user_id = ?"
      )
      .run(status, updatedAt, taskId, user.id);

    if (Number(res.changes) === 0) {
      return {
        success: false,
        error: "Task not found or you do not have permission to update it.",
      };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to update task status: ${message}`,
    };
  }

  const updated = getTaskByIdForUser(taskId, user.id);
  revalidatePath("/dashboard");
  revalidatePath("/tasks");

  return {
    success: true,
    message:
      status === "Completed"
        ? "Task marked as completed."
        : `Task moved to ${status}.`,
    data: updated ?? undefined,
  };
}

export async function deleteTaskAction(taskId: string): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to delete a task.",
    };
  }

  const db = getDb();
  try {
    const res = db
      .prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?")
      .run(taskId, user.id);

    if (Number(res.changes) === 0) {
      return {
        success: false,
        error: "Task not found or you do not have permission to delete it.",
      };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to delete task: ${message}`,
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tasks");

  return {
    success: true,
    message: "Task deleted permanently.",
  };
}
