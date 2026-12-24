import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AlertCircle, Plus } from "lucide-react";
import { TaskList } from "@/components/tasks";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import type { Category, TaskWithCategory } from "@/types/database";

export const metadata: Metadata = {
  title: "All Tasks",
};

export default async function AllTasksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [
    { data: taskRows, error: tasksError },
    { data: categoryRows, error: categoriesError },
  ] = await Promise.all([
    supabase
      .from("tasks")
      .select("*, categories(id, name)")
      .eq("user_id", user.id)
      .order("deadline", { ascending: true }),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name", { ascending: true }),
  ]);

  const tasks = (taskRows ?? []) as TaskWithCategory[];
  const categories = (categoryRows ?? []) as Category[];
  const errorMessage = tasksError?.message ?? categoriesError?.message ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26] sm:text-4xl">
            All Tasks
          </h1>
          <p className="mt-1 text-sm text-[#536661]">
            Search, filter, sort, complete, edit, or delete your academic tasks.
          </p>
        </div>
        <Link href="/tasks/add">
          <Button leftIcon={<Plus className="h-4 w-4" />}>Add Task</Button>
        </Link>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>Failed to load tasks: {errorMessage}</span>
        </div>
      )}

      <TaskList initialTasks={tasks} categories={categories} />
    </div>
  );
}
