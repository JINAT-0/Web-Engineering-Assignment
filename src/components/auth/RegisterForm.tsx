"use client";

import React, { useActionState, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { registerAction } from "@/lib/actions/auth";

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {state?.error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      {state?.success && state.message && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <CheckCircle2 className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>{state.message}</span>
        </div>
      )}

      <Input
        label="Full Name"
        name="fullName"
        type="text"
        autoComplete="name"
        placeholder="e.g., Ayesha Rahman"
        required
        leftIcon={<User className="h-4 w-4" />}
        error={state?.fieldErrors?.fullName?.[0]}
      />

      <Input
        label="Email Address"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@university.edu"
        required
        leftIcon={<Mail className="h-4 w-4" />}
        error={state?.fieldErrors?.email?.[0]}
      />

      <Input
        label="Password"
        name="password"
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
        placeholder="At least 8 characters with letters & numbers"
        required
        leftIcon={<Lock className="h-4 w-4" />}
        error={state?.fieldErrors?.password?.[0]}
        helperText="Minimum 8 characters, including at least one letter and one number."
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        }
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type={showPassword ? "text" : "password"}
        autoComplete="new-password"
        placeholder="Re-enter your password"
        required
        leftIcon={<Lock className="h-4 w-4" />}
        error={state?.fieldErrors?.confirmPassword?.[0]}
      />

      <Button type="submit" size="lg" className="w-full mt-2" isLoading={isPending}>
        Create Free Account
      </Button>
    </form>
  );
}
