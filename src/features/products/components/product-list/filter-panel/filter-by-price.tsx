"use client";

import { useSearchParams } from "next/navigation";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";
import { useUpdateFilters } from "@/src/features/products/hooks/use-update-filters";

function FilterByPrice() {
  const [isOpen, setIsOpen] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const searchParams = useSearchParams();
  const { updateFilters } = useUpdateFilters();

  function handleToggle() {
    if (!isOpen) {
      setMinPrice(searchParams.get("minPrice") ?? "");
      setMaxPrice(searchParams.get("maxPrice") ?? "");
    }

    setIsOpen((prev) => !prev);
  }

  function handleApply() {
    updateFilters({
      minPrice,
      maxPrice,
    });

    setIsOpen(false);
  }

  return (
    <div className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={handleToggle}
        className="flex items-center justify-between border border-gray-300 rounded-xs px-4 py-2 text-sm text-gray-500 bg-white hover:border-gray-400 w-full sm:min-w-40"
      >
        <span>Select Price</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-white border border-gray-200 rounded-xs shadow-lg z-10 w-64 flex flex-col gap-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-fit text-sm bsm hover:text-gray-4"
              aria-label="Close price filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              type="number"
              min="0"
              placeholder="Min"
              className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-primary"
            />

            <span className="text-gray-400">-</span>

            <input
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              type="number"
              min="0"
              placeholder="Max"
              className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm outline-none focus:border-primary"
            />
          </div>

          <button
            type="button"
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
