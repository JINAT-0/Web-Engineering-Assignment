"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      leftIcon,
      rightElement,
      id,
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={cn(
              "block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112A26] placeholder:text-[#8A9B95] transition-colors",
              "focus:border-[#0E7C66] focus:outline-none focus:ring-2 focus:ring-[#0E7C66]/15",
              "disabled:cursor-not-allowed disabled:bg-[#EEF2EF] disabled:text-[#667872]",
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                : "border-[#D4DFD8] hover:border-[#B6C8BE]",
              Boolean(leftIcon) && "pl-10",
              Boolean(rightElement) && "pr-10",
              className
            )}
            {...props}
          />
          {rightElement && (
            <span className="absolute inset-y-0 right-2.5 flex items-center">
              {rightElement}
            </span>
          )}
        </div>
        {error ? (
          <p id={`${inputId}-error`} className="text-xs font-medium text-red-600">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-slate-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
