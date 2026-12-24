"use client";

import React from "react";
import { Search, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Category } from "@/types/database";

export interface TaskFilterState {
  search: string;
  status: string;
  priority: string;
  categoryId: string;
  sortBy: "deadline_asc" | "deadline_desc" | "newest";
}

export interface TaskFiltersProps {
  filters: TaskFilterState;
  categories: Category[];
  onChange: (next: TaskFilterState) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
}

export function TaskFilters({
  filters,
  categories,
  onChange,
  onReset,
  resultCount,
  totalCount,
}: TaskFiltersProps) {
  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.categoryId !== "all" ||
    filters.sortBy !== "deadline_asc";

  return (
    <Card padding="sm" className="p-4 space-y-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Input
            placeholder="Search tasks by title..."
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            leftIcon={<Search className="h-4 w-4" />}
            aria-label="Search tasks by title"
          />
        </div>

        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(e) => onChange({ ...filters, status: e.target.value })}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "Pending", label: "Pending" },
              { value: "In Progress", label: "In Progress" },
              { value: "Completed", label: "Completed" },
              { value: "Overdue", label: "Overdue" },
            ]}
          />
        </div>

        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by priority"
            value={filters.priority}
            onChange={(e) => onChange({ ...filters, priority: e.target.value })}
            options={[
              { value: "all", label: "All Priorities" },
              { value: "High", label: "High Priority" },
              { value: "Medium", label: "Medium Priority" },
              { value: "Low", label: "Low Priority" },
            ]}
          />
        </div>

        <div className="lg:col-span-2">
          <Select
            aria-label="Filter by category"
            value={filters.categoryId}
            onChange={(e) =>
              onChange({ ...filters, categoryId: e.target.value })
            }
            options={[
              { value: "all", label: "All Categories" },
              { value: "uncategorized", label: "Uncategorized" },
              ...categories.map((cat) => ({ value: cat.id, label: cat.name })),
            ]}
          />
        </div>

        <div className="lg:col-span-2">
          <Select
            aria-label="Sort tasks"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({
                ...filters,
                sortBy: e.target.value as TaskFilterState["sortBy"],
              })
            }
            options={[
              { value: "deadline_asc", label: "Soonest Deadline" },
              { value: "deadline_desc", label: "Latest Deadline" },
              { value: "newest", label: "Newest Added" },
            ]}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-1">
        <span>
          Showing <strong className="text-slate-800">{resultCount}</strong> of{" "}
          <strong className="text-slate-800">{totalCount}</strong> task
          {totalCount === 1 ? "" : "s"}
        </span>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
          >
            Reset filters
          </Button>
        )}
      </div>
    </Card>
  );
}
