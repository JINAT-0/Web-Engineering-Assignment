import { z } from "zod";

export const taskPrioritySchema = z.enum(["High", "Medium", "Low"], {
  errorMap: () => ({ message: "Please select a valid priority." }),
});

export const taskStatusSchema = z.enum(["Pending", "In Progress", "Completed"], {
  errorMap: () => ({ message: "Please select a valid status." }),
});

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Task title must be at least 2 characters.")
    .max(160, "Task title must be 160 characters or fewer."),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be 2000 characters or fewer.")
    .optional()
    .default(""),
  categoryId: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((val) => (val && val.length > 0 ? val : null))
    .refine(
      (val) =>
        val === null ||
        /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
          val
        ),
      { message: "Invalid category selected." }
    ),
  deadline: z
    .string()
    .trim()
    .min(1, "Deadline date and time is required.")
    .refine((val) => !Number.isNaN(new Date(val).getTime()), {
      message: "Please provide a valid deadline date and time.",
    }),
  priority: taskPrioritySchema,
  status: taskStatusSchema,
});

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required.")
    .max(50, "Category name must be 50 characters or fewer."),
});

export type TaskFormInput = z.infer<typeof taskSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;

export function extractFieldErrors(
  error: z.ZodError
): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>;
}
