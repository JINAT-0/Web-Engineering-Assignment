import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TaskForm } from "@/components/tasks";
import { createClient } from "@/lib/supabase/server";
import type { Category, Task } from "@/types/database";

export const metadata: Metadata = {
  title: "Edit Task",
};

export default async function EditTaskPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Reject clearly invalid UUIDs early
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
  ) {
    notFound();
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ data: taskRow }, { data: categoryRows }] = await Promise.all([
    supabase
      .from("tasks")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("categories")
      .select("*")
      .eq("user_id", user.id)
      .order("name", { ascending: true }),
  ]);

  if (!taskRow) {
    notFound();
  }

  const task = taskRow as Task;
  const categories = (categoryRows ?? []) as Category[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26] sm:text-4xl">
          Edit Task
        </h1>
        <p className="mt-1 text-sm text-[#536661]">
          Update task details, deadline, priority, category, or completion
          status.
        </p>
      </div>

      <TaskForm mode="edit" categories={categories} initialTask={task} />
    </div>
  );
}
