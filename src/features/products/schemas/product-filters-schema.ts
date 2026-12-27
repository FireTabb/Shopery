import { z } from "zod";

export const productFiltersSchema = z.object({
  category: z.string().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  sort: z.enum(["date-oldest", "date-latest", "price-desc", "price-asc"]).optional(),
  page: z.coerce.number().int().positive().optional(),
  featured: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
  brand: z.string().optional(),
  tags: z.preprocess((value) => {
    if (typeof value === "string") return [value];
    return value;
  }, z.array(z.string()).optional()),

  search: z.string().trim().max(50).optional(),
});

export type ProductSearchParams = z.infer<typeof productFiltersSchema>;
