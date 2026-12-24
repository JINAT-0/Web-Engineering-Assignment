"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, required, rows = 4, ...props }, ref) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-slate-700"
          >
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          className={cn(
            "block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#112A26] placeholder:text-[#8A9B95] transition-colors resize-y",
            "focus:border-[#0E7C66] focus:outline-none focus:ring-2 focus:ring-[#0E7C66]/15",
            "disabled:cursor-not-allowed disabled:bg-[#EEF2EF] disabled:text-[#667872]",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
              : "border-[#D4DFD8] hover:border-[#B6C8BE]",
            className
          )}
          {...props}
        />
        {error ? (
          <p id={`${textareaId}-error`} className="text-xs font-medium text-red-600">
            {error}
          </p>
        ) : helperText ? (
          <p className="text-xs text-slate-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
