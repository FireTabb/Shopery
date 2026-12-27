"use client";

import { X } from "lucide-react";
import { useUpdateFilters } from "@/src/features/products/hooks/use-update-filters";

type RemoveActiveFiltersProps = {
  filters: [string, string | number | boolean | string[]][];
};

function RemoveActiveFilters({ filters }: RemoveActiveFiltersProps) {
  const { updateFilters } = useUpdateFilters();

  function handleRemoveFilter(e: React.MouseEvent<HTMLButtonElement>) {
    const filter = e.currentTarget.value;
    updateFilters({ [filter]: null });
  }

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <span className="text-gray-500">Active Filters:</span>

      {filters.map(([key, value]) => {
        if (key === "page" || key === "featured") return null;

        return (
          <div
            key={key}
            className="flex items-center gap-2 bg-gray-100 text-gray-800 px-3 py-1 rounded-xs border border-gray-200 bsm"
          >
            {key === "minPrice" && <span>min - ${value}</span>}
            {key === "maxPrice" && <span>max - ${value}</span>}
            {key === "tags" && <span>tags - {value + ""}</span>}

            {value === "price-asc" && <span>price - Lowest</span>}
            {value === "price-desc" && <span>price - Highest</span>}

            {key !== "minPrice" &&
              key !== "maxPrice" &&
              key !== "tags" &&
              value !== "price-asc" &&
              value !== "price-desc" && <span>{value}</span>}

            <button
              type="button"
              onClick={handleRemoveFilter}
              value={key}
              className="text-gray-500 hover:text-gray-800 outline-none"
              aria-label={`Remove ${key} filter`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default RemoveActiveFilters;
