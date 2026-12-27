"use client";

import { ChevronDown } from "lucide-react";
import { useSearchParams } from "next/navigation";
import type { DatabaseBrand } from "@/src/features/brands/servicies/brand-service";
import { useUpdateFilters } from "@/src/features/products/hooks/use-update-filters";

type FilterByBrandProps = {
  brands: DatabaseBrand[];
};

function FilterByBrand({ brands }: FilterByBrandProps) {
  const searchParams = useSearchParams();
  const { updateFilters } = useUpdateFilters();

  const selectedBrand = searchParams.get("brand") ?? "";

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    updateFilters({ brand: e.target.value });
  }

  return (
    <div className="relative w-full sm:w-auto">
      <select
        onChange={handleChange}
        value={selectedBrand}
        className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 bsr text-gray-700 bg-white outline-none focus:border-primary w-full sm:min-w-40 cursor-pointer"
      >
        <option value="">Select Brand</option>

        {brands.map((brand) => (
          <option key={brand.id} value={brand.name}>
            {brand.name}
          </option>
        ))}
      </select>

      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
}

export default FilterByBrand;
