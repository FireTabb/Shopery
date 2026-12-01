"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { DatabaseBrand } from "@/src/features/brands/servicies/brand-service";

type FilterByBrandProps = {
  brands: DatabaseBrand[];
};

function FilterByBrand({ brands }: FilterByBrandProps) {
  const [selectedBrand, setSelectedBrand] = useState("");
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const value = e.target.value;
    if (!value) return;

    setSelectedBrand(value);
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    params.set("brand", value);
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="relative w-full sm:w-auto">
      <select
        onChange={handleChange}
        value={selectedBrand}
        className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 bsr text-gray-700 bg-white outline-none focus:border-primary w-full sm:min-w-40 cursor-pointer"
      >
        <option value="" disabled>
          Select Brand
        </option>
        {brands.map((brand) => (
          <option key={brand.id} className="hover:bg-soft-primary">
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
