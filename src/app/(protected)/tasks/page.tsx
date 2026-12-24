import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { TaskList } from "@/components/tasks";
import { Button } from "@/components/ui/Button";
import { getCurrentUser } from "@/lib/auth/session";
import {
  listCategoriesForUser,
  listTasksWithCategoryForUser,
} from "@/lib/db";

export const metadata: Metadata = {
  title: "All Tasks",
};

export default async function AllTasksPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const tasks = listTasksWithCategoryForUser(user.id);
  const categories = listCategoriesForUser(user.id);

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
          <Button variant="accent" leftIcon={<Plus className="h-4 w-4" />}>
            Add Task
          </Button>
        </Link>
      </div>

      <TaskList initialTasks={tasks} categories={categories} />
    </div>
  );
}
