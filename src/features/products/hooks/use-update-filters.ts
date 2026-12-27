"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type FilterValue = string | string[] | null;

type FilterChanges = Record<string, FilterValue>;

export function useUpdateFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  function updateFilters(changes: FilterChanges) {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("page");

    Object.entries(changes).forEach(([key, value]) => {
      params.delete(key);

      if (value === null || value === "") return;

      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, item));
      } else {
        params.set(key, value);
      }
    });

    const queryString = params.toString();

    router.replace(queryString ? `${pathname}?${queryString}` : pathname);
  }

  return { updateFilters };
}
