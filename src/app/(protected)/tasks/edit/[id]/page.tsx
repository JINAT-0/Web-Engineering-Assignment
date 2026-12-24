import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { TaskForm } from "@/components/tasks";
import { getCurrentUser } from "@/lib/auth/session";
import { getTaskByIdForUser, listCategoriesForUser } from "@/lib/db";

export const metadata: Metadata = {
  title: "Edit Task",
};

export default async function EditTaskPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const task = getTaskByIdForUser(id, user.id);
  if (!task) {
    notFound();
  }

  const categories = listCategoriesForUser(user.id);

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
