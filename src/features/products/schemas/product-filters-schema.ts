import { z } from "zod";

export const productFiltersSchema = z.object({
  category: z.string().optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  rate: z.coerce.number().min(0).max(5).optional(),
  sort: z.enum(["date-oldest", "date-latest", "price-desc", "price-asc"]).optional(),
  page: z.coerce.number().int().positive().optional(),
  featured: z.coerce.boolean().optional(),
  brand: z.string().optional(),
  tags: z.preprocess((value) => {
    if (typeof value === "string") return [value];
    return value;
  }, z.array(z.string()).optional()),

  search: z.string().optional(),
});

export type ProductSearchParams = z.infer<typeof productFiltersSchema>;
