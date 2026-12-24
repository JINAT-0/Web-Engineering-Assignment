"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Save, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";
import { updateProfileAction } from "@/lib/actions/profile";

export interface ProfileFormProps {
  initialFullName: string;
  email: string;
}

export function ProfileForm({ initialFullName, email }: ProfileFormProps) {
  const router = useRouter();
  const toast = useToast();
  const [fullName, setFullName] = useState(initialFullName);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError("Full name must be at least 2 characters.");
      return;
    }

    const formData = new FormData();
    formData.set("fullName", fullName.trim());

    startTransition(async () => {
      const result = await updateProfileAction(formData);
      if (!result.success) {
        setError(result.error ?? "Failed to update profile.");
        toast.error("Profile update failed", result.error);
        return;
      }

      toast.success("Profile updated", "Your display name has been saved.");
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>
            Update how your name appears across StudyMate.
          </CardDescription>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <Input
          label="Full Name"
          name="fullName"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          maxLength={80}
        />

        <Input
          label="Email Address"
          type="email"
          value={email}
          disabled
          helperText="Your account email used to sign in to StudyMate."
        />

        <div className="pt-2">
          <Button
            type="submit"
            isLoading={isPending}
            leftIcon={<Save className="h-4 w-4" />}
          >
            Save Profile
          </Button>
        </div>
      </form>
    </Card>
  );
}
