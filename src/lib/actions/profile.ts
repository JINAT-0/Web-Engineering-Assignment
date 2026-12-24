"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { profileUpdateSchema } from "@/lib/validations/auth";
import { categorySchema, extractFieldErrors } from "@/lib/validations/task";
import type { ActionResult, Category, Profile } from "@/types/database";

async function requireAuthenticatedUser() {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase is not configured. Please set up your environment variables in .env.local.",
      supabase: null,
      user: null,
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      error: "You must be logged in to perform this action.",
      supabase: null,
      user: null,
    };
  }

  return { error: null, supabase, user };
}

export async function updateProfileAction(
  formData: FormData
): Promise<ActionResult<Profile>> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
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

  const { data, error } = await supabase
    .from("profiles")
    .update({ full_name: parsed.data.fullName })
    .eq("id", user.id)
    .select("*")
    .single();

  if (error) {
    return {
      success: false,
      error: `Failed to update profile: ${error.message}`,
    };
  }

  // Keep Supabase auth metadata synchronized with profile full name
  await supabase.auth.updateUser({
    data: { full_name: parsed.data.fullName },
  });

  revalidatePath("/", "layout");
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  return {
    success: true,
    message: "Profile updated successfully.",
    data,
  };
}

export async function createCategoryAction(
  name: string
): Promise<ActionResult<Category>> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
  }

  const parsed = categorySchema.safeParse({ name });
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid category name.",
    };
  }

  const { data, error } = await supabase
    .from("categories")
    .insert({ user_id: user.id, name: parsed.data.name })
    .select("*")
    .single();

  if (error) {
    const friendly =
      error.code === "23505"
        ? "You already have a category with that name."
        : `Failed to create category: ${error.message}`;
    return { success: false, error: friendly };
  }

  revalidatePath("/profile");
  revalidatePath("/tasks");
  revalidatePath("/tasks/add");
  return {
    success: true,
    message: "Category added.",
    data,
  };
}

export async function deleteCategoryAction(
  categoryId: string
): Promise<ActionResult> {
  const { supabase, user, error: authError } = await requireAuthenticatedUser();
  if (authError || !supabase || !user) {
    return { success: false, error: authError ?? "Authentication required." };
  }

  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", categoryId)
    .eq("user_id", user.id);

  if (error) {
    return {
      success: false,
      error: `Failed to delete category: ${error.message}`,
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
