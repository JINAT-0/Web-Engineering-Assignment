import React from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  accent?: "indigo" | "amber" | "emerald" | "red" | "slate";
  helper?: string;
}

const accentStyles = {
  indigo: "bg-[#E6F2ED] text-[#0E7C66]",
  amber: "bg-amber-50 text-amber-700",
  emerald: "bg-emerald-50 text-emerald-700",
  red: "bg-[#FDEEEB] text-[#C13427]",
  slate: "bg-[#EEF2EF] text-[#354B45]",
};

export function StatCard({
  label,
  value,
  icon,
  accent = "indigo",
  helper,
}: StatCardProps) {
  return (
    <Card padding="sm" className="p-5 transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#536661]">
            {label}
          </p>
          <p className="font-display text-3xl font-extrabold tracking-tight text-[#112A26]">
            {value}
          </p>
          {helper && <p className="text-xs text-[#667872]">{helper}</p>}
        </div>
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            accentStyles[accent]
          )}
          aria-hidden="true"
        >
          {icon}
        </div>
      </div>
    </Card>
  );
}
