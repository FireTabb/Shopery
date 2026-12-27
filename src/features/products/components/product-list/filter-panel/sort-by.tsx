"use client";

import { ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useUpdateFilters } from "../../../hooks/use-update-filters";

function SortBy() {
  const searchParams = useSearchParams();
  const { updateFilters } = useUpdateFilters();

  const selectedSort = searchParams.get("sort") ?? "";

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    updateFilters({ sort: e.target.value });
  }

  return (
    <div className="w-full lg:w-auto">
      <div className="relative w-full lg:w-auto">
        <select
          value={selectedSort}
          onChange={handleChange}
          className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 text-sm text-gray-700 bg-white outline-none focus:border-primary w-full lg:min-w-40 cursor-pointer"
        >
          <option value="date-latest">Sort by: Latest</option>
          <option value="date-oldest">Sort by: Oldest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export default SortBy;
