import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { TaskForm } from "@/components/tasks";
import { getCurrentUser } from "@/lib/auth/session";
import { listCategoriesForUser } from "@/lib/db";

export const metadata: Metadata = {
  title: "Add Task",
};

export default async function AddTaskPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const categories = listCategoriesForUser(user.id);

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
