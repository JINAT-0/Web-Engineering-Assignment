"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import {
  createCategoryAction,
  deleteCategoryAction,
} from "@/lib/actions/profile";
import type { Category } from "@/types/database";

export function CategoryManager({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const router = useRouter();
  const toast = useToast();
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newName, setNewName] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) {
      toast.error("Category name required", "Please enter a category name.");
      return;
    }

    startTransition(async () => {
      const result = await createCategoryAction(trimmed);
      if (!result.success || !result.data) {
        toast.error("Could not add category", result.error);
        return;
      }

      setCategories((prev) =>
        [...prev, result.data!].sort((a, b) => a.name.localeCompare(b.name))
      );
      setNewName("");
      toast.success("Category added", `"${result.data.name}" is ready to use.`);
      router.refresh();
    });
  };

  const handleDelete = async (category: Category) => {
    setDeletingId(category.id);
    const result = await deleteCategoryAction(category.id);
    setDeletingId(null);

    if (!result.success) {
      toast.error("Could not delete category", result.error);
      return;
    }

    setCategories((prev) => prev.filter((item) => item.id !== category.id));
    toast.success(
      "Category deleted",
      "Tasks in this category are now uncategorized."
    );
    router.refresh();
  };

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Academic Categories</CardTitle>
          <CardDescription>
            Organize your tasks by course, assignment type, or study area.
          </CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={handleAdd} className="flex flex-col sm:flex-row gap-2.5">
        <Input
          placeholder="e.g., Web Engineering, Thesis, Quizzes"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          maxLength={50}
          aria-label="New category name"
        />
        <Button
          type="submit"
          isLoading={isPending}
          leftIcon={<Plus className="h-4 w-4" />}
          className="shrink-0"
        >
          Add Category
        </Button>
      </form>

      <div className="mt-5 space-y-2">
        {categories.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No categories yet. Add one above to organize your tasks.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200/80">
            {categories.map((cat) => (
              <li
                key={cat.id}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <Tag className="h-4 w-4 text-[#0E7C66]" aria-hidden="true" />
                  {cat.name}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  disabled={deletingId === cat.id}
                  aria-label={`Delete category ${cat.name}`}
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
