"use client";

import { ChevronDown } from "lucide-react";
import type { DatabaseCategory } from "@/src/features/categories/servicies/category-service";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useState } from "react";

type FilterByCategoryProps = {
  categories: DatabaseCategory[];
};

function FilterByCategory({ categories }: FilterByCategoryProps) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const pathname = usePathname();
  const { replace } = useRouter();

  const searchParams = useSearchParams();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setSelectedCategory(e.target.value);
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    params.set("category", e.target.value);

    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="relative w-full sm:w-auto">
      <select
        onChange={handleChange}
        value={selectedCategory}
        className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 bsr text-gray-700 bg-white outline-none focus:border-primary w-full sm:min-w-40 cursor-pointer"
      >
        <option value="" disabled>
          Select Category
        </option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.slug} className="hover:bg-soft-primary">
            {cat.name}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
}

export default FilterByCategory;
