import { z } from "zod";

export const reviewSchema = z.object({
  productId: z.uuid(),
  rate: z.number().int().min(1).max(5),
  text: z.string().trim().min(1).max(1000),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
