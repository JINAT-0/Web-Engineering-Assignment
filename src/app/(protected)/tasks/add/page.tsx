import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { TaskForm } from "@/components/tasks";
import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/types/database";

export const metadata: Metadata = {
  title: "Add Task",
};

export default async function AddTaskPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: categoryRows } = await supabase
    .from("categories")
    .select("*")
    .eq("user_id", user.id)
    .order("name", { ascending: true });

  const categories = (categoryRows ?? []) as Category[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26] sm:text-4xl">
          Add New Task
        </h1>
        <p className="mt-1 text-sm text-[#536661]">
          Create a new academic task and save it directly to your account.
        </p>
      </div>

      <TaskForm mode="create" categories={categories} />
    </div>
  );
}
