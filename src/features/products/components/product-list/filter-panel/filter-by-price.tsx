"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";

function FilterByPrice() {
  const [isOpen, setIsOpen] = useState(false);

  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const searchParams = useSearchParams();
  const pathName = usePathname();
  const { replace } = useRouter();

  function handleApply() {
    const params = new URLSearchParams(searchParams);
    params.delete("page");

    if (minPrice) {
      params.set("minPrice", minPrice.toString());
    } else {
      setMinPrice(null);
      params.delete("minPrice");
    }

    if (maxPrice) {
      params.set("maxPrice", maxPrice.toString());
    } else {
      setMaxPrice(null);
      params.delete("maxPrice");
    }

    replace(`${pathName}?${params.toString()}`);

    setIsOpen(false);
  }

  return (
    <div className="relative w-full sm:w-auto">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-between border border-gray-300 rounded-xs px-4 py-2 text-sm text-gray-500 bg-white hover:border-gray-400 w-full sm:min-w-[160px]"
      >
        <span>Select Price</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-white border border-gray-200 rounded-xs shadow-lg z-10 w-64 flex flex-col gap-3">
          <div className="flex justify-end">
            <button
              onClick={() => setIsOpen(false)}
              className="w-fit text-sm bsm hover:text-gray-4"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              value={minPrice ?? ""}
              onChange={(e) => setMinPrice(Number(e.target.value))}
              type="number"
              min="0"
              placeholder="Min"
              className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-primary"
            />
            <span className="text-gray-400">-</span>
            <input
              value={maxPrice ?? ""}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              type="number"
              min="0"
              placeholder="Max"
              className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-primary"
            />
          </div>
          <button
            onClick={handleApply}
            className="bg-primary text-white rounded py-1.5 text-sm bsm hover:bg-hard-primary transition"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterByPrice;
