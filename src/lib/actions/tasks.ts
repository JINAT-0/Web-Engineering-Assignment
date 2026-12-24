"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { extractFieldErrors, taskSchema } from "@/lib/validations/task";
import type { ActionResult, Task, TaskStatus } from "@/types/database";

async function requireAuthenticatedUser() {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase is not configured. Please set up your environment variables in .env.local.",
      supabase: null,
      user: null,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      error: "You must be logged in to perform this action.",
      supabase: null,
      user: null,
    };
  }

  return { error: null, supabase, user };
}

function normalizeDeadlineToISO(deadlineInput: string): string {
  const parsed = new Date(deadlineInput);
  return parsed.toISOString();
}

export async function createTaskAction(
  formData: FormData
): Promise<ActionResult<Task>> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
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

  const { data, error } = await supabase
    .from("tasks")
    .insert({
      user_id: user.id,
      category_id: parsed.data.categoryId,
      title: parsed.data.title,
      description: parsed.data.description,
      deadline: normalizeDeadlineToISO(parsed.data.deadline),
      priority: parsed.data.priority,
      status: parsed.data.status,
    })
    .select("*")
    .single();

  if (error) {
    return {
      success: false,
      error: `Failed to create task: ${error.message}`,
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tasks");
  return {
    success: true,
    message: "Task created successfully.",
    data,
  };
}

export async function updateTaskAction(
  taskId: string,
  formData: FormData
): Promise<ActionResult<Task>> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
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

  const { data, error } = await supabase
    .from("tasks")
    .update({
      category_id: parsed.data.categoryId,
      title: parsed.data.title,
      description: parsed.data.description,
      deadline: normalizeDeadlineToISO(parsed.data.deadline),
      priority: parsed.data.priority,
      status: parsed.data.status,
    })
    .eq("id", taskId)
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) {
    return {
      success: false,
      error: `Failed to update task: ${error.message}`,
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tasks");
  revalidatePath(`/tasks/edit/${taskId}`);
  return {
    success: true,
    message: "Task updated successfully.",
    data,
  };
}

export async function updateTaskStatusAction(
  taskId: string,
  status: TaskStatus
): Promise<ActionResult<Task>> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
  }

  const { data, error } = await supabase
    .from("tasks")
    .update({ status })
    .eq("id", taskId)
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) {
    return {
      success: false,
      error: `Failed to update task status: ${error.message}`,
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tasks");
  return {
    success: true,
    message:
      status === "Completed"
        ? "Task marked as completed."
        : `Task moved to ${status}.`,
    data,
  };
}

export async function deleteTaskAction(
  taskId: string
): Promise<ActionResult> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
  }

  const { error, count } = await supabase
    .from("tasks")
    .delete({ count: "exact" })
    .eq("id", taskId)
    .eq("user_id", user.id);

  if (error) {
    return {
      success: false,
      error: `Failed to delete task: ${error.message}`,
    };
  }

  if (count === 0) {
    return {
      success: false,
      error: "Task not found or you do not have permission to delete it.",
    };
  }

  revalidatePath("/dashboard");
  revalidatePath("/tasks");
  return {
    success: true,
    message: "Task deleted permanently.",
  };
}
