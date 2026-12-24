import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "neutral";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-[#EEF2EF] text-[#354B45] border-[#DCE4DE]",
  primary: "bg-[#E6F2ED] text-[#0E7C66] border-[#C5E0D5]",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  warning: "bg-amber-50 text-amber-800 border-amber-200/80",
  danger: "bg-[#FDEEEB] text-[#C13427] border-[#F6CCC4]",
  neutral: "bg-[#F4F6F4] text-[#536661] border-[#DCE4DE]",
};

const dotClasses: Record<BadgeVariant, string> = {
  default: "bg-[#536661]",
  primary: "bg-[#0E7C66]",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-[#E05A47]",
  neutral: "bg-[#8A9B95]",
};

export function Badge({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full", dotClasses[variant])}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
