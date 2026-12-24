"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "outline"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#112A26] text-white hover:bg-[#1B3F39] focus-visible:ring-[#0E7C66] shadow-sm",
  accent:
    "bg-[#0E7C66] text-white hover:bg-[#0B6654] focus-visible:ring-[#0E7C66] shadow-sm",
  secondary:
    "bg-[#E6F2ED] text-[#112A26] hover:bg-[#D5E9E1] focus-visible:ring-[#0E7C66]",
  outline:
    "border border-[#D4DFD8] bg-white text-[#112A26] hover:bg-[#EEF4F1] hover:border-[#B6C8BE] focus-visible:ring-[#0E7C66]",
  ghost:
    "bg-transparent text-[#536661] hover:bg-[#E9F0EC] hover:text-[#112A26] focus-visible:ring-[#0E7C66]",
  danger:
    "bg-[#DC3F30] text-white hover:bg-[#C13427] focus-visible:ring-[#DC3F30] shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-xs gap-1.5 rounded-full",
  md: "h-10 px-4.5 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-sm gap-2 rounded-full",
  icon: "h-9 w-9 rounded-xl justify-center",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      leftIcon,
      rightIcon,
      type = "button",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 cursor-pointer active:scale-[0.98]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
