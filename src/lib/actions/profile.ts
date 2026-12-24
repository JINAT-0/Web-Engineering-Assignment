"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { getDb, newId, nowIso } from "@/lib/db";
import { profileUpdateSchema } from "@/lib/validations/auth";
import { categorySchema, extractFieldErrors } from "@/lib/validations/task";
import type { ActionResult, Category, Profile } from "@/types/database";

export async function updateProfileAction(
  formData: FormData
): Promise<ActionResult<Profile>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to update your profile.",
    };
  }

  const parsed = profileUpdateSchema.safeParse({
    fullName: formData.get("fullName"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: "Please enter a valid full name.",
      fieldErrors: extractFieldErrors(parsed.error),
    };
  }

  const db = getDb();
  try {
    db.prepare("UPDATE profiles SET full_name = ? WHERE id = ?").run(
      parsed.data.fullName.trim(),
      user.id
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to update profile: ${message}`,
    };
  }

  revalidatePath("/", "layout");
  revalidatePath("/dashboard");
  revalidatePath("/profile");

  return {
    success: true,
    message: "Profile updated successfully.",
    data: {
      id: user.id,
      full_name: parsed.data.fullName.trim(),
      created_at: user.created_at,
    },
  };
}

export async function createCategoryAction(
  name: string
): Promise<ActionResult<Category>> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to create a category.",
    };
  }

  const parsed = categorySchema.safeParse({ name });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid category name.",
    };
  }

  const db = getDb();
  const id = newId();
  const createdAt = nowIso();
  const cleanName = parsed.data.name.trim();

  try {
    db.prepare(
      "INSERT INTO categories (id, user_id, name, created_at) VALUES (?, ?, ?, ?)"
    ).run(id, user.id, cleanName, createdAt);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: message.includes("UNIQUE")
        ? "You already have a category with that name."
        : `Failed to create category: ${message}`,
    };
  }

  revalidatePath("/profile");
  revalidatePath("/tasks");
  revalidatePath("/tasks/add");

  return {
    success: true,
    message: "Category added.",
    data: {
      id,
      user_id: user.id,
      name: cleanName,
      created_at: createdAt,
    },
  };
}

export async function deleteCategoryAction(
  categoryId: string
): Promise<ActionResult> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      error: "You must be logged in to delete a category.",
    };
  }

  const db = getDb();
  try {
    db.prepare("DELETE FROM categories WHERE id = ? AND user_id = ?").run(
      categoryId,
      user.id
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Database error.";
    return {
      success: false,
      error: `Failed to delete category: ${message}`,
    };
  }

  revalidatePath("/profile");
  revalidatePath("/tasks");
  revalidatePath("/tasks/add");

  return {
    success: true,
    message: "Category removed.",
  };
}
