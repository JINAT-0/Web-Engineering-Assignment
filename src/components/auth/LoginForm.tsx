"use client";

import React, { useActionState, useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginAction } from "@/lib/actions/auth";

export function LoginForm({
  setupRequired = false,
}: {
  setupRequired?: boolean;
}) {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {setupRequired && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>
            Connect your Supabase project by adding{" "}
            <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            in <code className="font-mono text-xs">.env.local</code>.
          </span>
        </div>
      )}

      {state?.error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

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
        autoComplete="current-password"
        placeholder="Enter your password"
        required
        leftIcon={<Lock className="h-4 w-4" />}
        error={state?.fieldErrors?.password?.[0]}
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

      <Button type="submit" size="lg" className="w-full mt-2" isLoading={isPending}>
        Log in to StudyMate
      </Button>
    </form>
  );
}
