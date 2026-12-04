"use client";

import { ChevronDown } from "lucide-react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

function SortBy() {
  const [selectedSortBy, setSelectedSortBy] = useState("");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { replace } = useRouter();

  function handleChang(e: React.ChangeEvent<HTMLSelectElement>) {
    setSelectedSortBy(e.target.value);

    const params = new URLSearchParams(searchParams);
    params.set("sort", e.target.value);

    replace(`${pathname}?${params}`);
  }

  return (
    <div className="w-full lg:w-auto">
      <div className="relative w-full lg:w-auto">
        <select
          onChange={handleChang}
          value={selectedSortBy}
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
