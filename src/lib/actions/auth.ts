"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, newId, nowIso, seedStarterCategories } from "@/lib/db";
import {
  createSession,
  destroySession,
  hashPassword,
  verifyPassword,
} from "@/lib/auth/session";
import { loginSchema, registerSchema } from "@/lib/validations/auth";
import { extractFieldErrors } from "@/lib/validations/task";
import type { ActionResult } from "@/types/database";

export async function loginAction(
  _prevState: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const db = getDb();
  const normalizedEmail = parsed.data.email.trim().toLowerCase();
  const user = db
    .prepare("SELECT id, password_hash FROM profiles WHERE lower(email) = ?")
    .get(normalizedEmail);

  if (!user || !verifyPassword(parsed.data.password, String(user.password_hash))) {
    return {
      success: false,
      error:
        "Invalid email or password. Please check your credentials and try again.",
    };
  }

  await createSession(String(user.id));
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function registerAction(
  _prevState: ActionResult<{ requiresEmailConfirmation?: boolean }> | null,
  formData: FormData
): Promise<ActionResult<{ requiresEmailConfirmation?: boolean }>> {
  const parsed = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const db = getDb();
  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  const existing = db
    .prepare("SELECT id FROM profiles WHERE lower(email) = ?")
    .get(normalizedEmail);

  if (existing) {
    return {
      success: false,
      error: "An account with this email already exists. Please log in instead.",
    };
  }

  const userId = newId();
  const passwordHash = hashPassword(parsed.data.password);
  const createdAt = nowIso();

  try {
    db.prepare(
      "INSERT INTO profiles (id, full_name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)"
    ).run(userId, parsed.data.fullName.trim(), normalizedEmail, passwordHash, createdAt);

    seedStarterCategories(userId);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: message.includes("UNIQUE")
        ? "An account with this email already exists. Please log in instead."
        : `Failed to create account: ${message}`,
    };
  }

  await createSession(userId);
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  revalidatePath("/", "layout");
  redirect("/login");
}
