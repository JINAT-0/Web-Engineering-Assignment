"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { createTaskAction, updateTaskAction } from "@/lib/actions/tasks";
import { getDefaultDeadlineInput, toDateTimeLocalValue } from "@/lib/utils";
import type { Category, Task } from "@/types/database";

export interface TaskFormProps {
  mode: "create" | "edit";
  categories: Category[];
  initialTask?: Task;
}

export function TaskForm({ mode, categories, initialTask }: TaskFormProps) {
  const router = useRouter();
  const toast = useToast();
  const [isPending, startTransition] = useTransition();

  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [description, setDescription] = useState(initialTask?.description ?? "");
  const [categoryId, setCategoryId] = useState(initialTask?.category_id ?? "");
  const [deadline, setDeadline] = useState(
    initialTask
      ? toDateTimeLocalValue(initialTask.deadline)
      : getDefaultDeadlineInput()
  );
  const [priority, setPriority] = useState(initialTask?.priority ?? "Medium");
  const [status, setStatus] = useState(initialTask?.status ?? "Pending");
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const categoryOptions = [
    { value: "", label: "No category (Uncategorized)" },
    ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setFieldErrors({});

    // Client-side validation for immediate feedback
    const clientErrors: Record<string, string[]> = {};
    if (title.trim().length < 2) {
      clientErrors.title = ["Task title must be at least 2 characters."];
    }
    if (!deadline) {
      clientErrors.deadline = ["Deadline date and time is required."];
    } else if (Number.isNaN(new Date(deadline).getTime())) {
      clientErrors.deadline = ["Please provide a valid deadline date and time."];
    }

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError("Please fix the highlighted fields.");
      return;
    }

    const formData = new FormData();
    formData.set("title", title.trim());
    formData.set("description", description.trim());
    formData.set("categoryId", categoryId);
    // Send an ISO string so server timezone matches the student's chosen local deadline
    formData.set("deadline", new Date(deadline).toISOString());
    formData.set("priority", priority);
    formData.set("status", status);

    startTransition(async () => {
      const result =
        mode === "create"
          ? await createTaskAction(formData)
          : await updateTaskAction(initialTask!.id, formData);

      if (!result.success) {
        setFormError(result.error ?? "Something went wrong. Please try again.");
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        toast.error(
          mode === "create" ? "Failed to create task" : "Failed to update task",
          result.error
        );
        return;
      }

      toast.success(
        mode === "create" ? "Task created" : "Task updated",
        result.message
      );
      router.push("/tasks");
      router.refresh();
    });
  };

  return (
    <Card padding="lg" className="max-w-2xl">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <Input
          label="Task Title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Complete Database ER Diagram Assignment"
          required
          maxLength={160}
          error={fieldErrors.title?.[0]}
        />

        <Textarea
          label="Description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add lecture notes, submission instructions, or study milestones..."
          rows={4}
          maxLength={2000}
          error={fieldErrors.description?.[0]}
          helperText="Optional details to help you prepare effectively."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Select
            label="Category"
            name="categoryId"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            options={categoryOptions}
            error={fieldErrors.categoryId?.[0]}
          />

          <Input
            label="Deadline"
            name="deadline"
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
            error={fieldErrors.deadline?.[0]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Select
            label="Priority"
            name="priority"
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "High" | "Medium" | "Low")
            }
            required
            options={[
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
            error={fieldErrors.priority?.[0]}
          />

          <Select
            label="Status"
            name="status"
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as "Pending" | "In Progress" | "Completed"
              )
            }
            required
            options={[
              { value: "Pending", label: "Pending" },
              { value: "In Progress", label: "In Progress" },
              { value: "Completed", label: "Completed" },
            ]}
            error={fieldErrors.status?.[0]}
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-4 border-t border-slate-100">
          <Link href="/tasks">
            <Button
              variant="outline"
              type="button"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              disabled={isPending}
              className="w-full sm:w-auto"
            >
              Back to Tasks
            </Button>
          </Link>

          <Button
            type="submit"
            isLoading={isPending}
            leftIcon={<Save className="h-4 w-4" />}
            className="w-full sm:w-auto"
          >
            {mode === "create" ? "Create Task" : "Save Changes"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
