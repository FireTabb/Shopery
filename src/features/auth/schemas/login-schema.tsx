import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("please enter a valid email address"),
  password: z.string(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
