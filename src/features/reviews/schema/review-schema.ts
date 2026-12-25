import { z } from "zod";

export const reviewSchema = z.object({
  productId: z.uuid(),
  rate: z.number().int().min(1, "Rating needed!").max(5, "You cant rate more than 5!"),
  text: z.string().trim().min(1, "Write your review!").max(1000),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
