import { z } from "zod";

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, "password must be at least 8 chartacharacterscters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirmPassword"],
  });

export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;
