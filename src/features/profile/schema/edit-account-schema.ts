import { z } from "zod";

export const editAccountSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  phone: z.string().trim().min(1).max(20),
});

export type EditAccountFormValues = z.infer<typeof editAccountSchema>;
