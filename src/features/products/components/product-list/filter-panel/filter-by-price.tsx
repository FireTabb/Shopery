"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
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
      {/*
       * In a real scenario, this would trigger a dropdown/popover.
       * Here we build the visual representation of the trigger.
       */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-between border border-gray-300 rounded-xs px-4 py-2 text-sm text-gray-500 bg-white hover:border-gray-400 w-full sm:min-w-[160px]"
      >
        <span>Select Price</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {/*
       * Visual Representation of the Price Inputs (Hidden by default in real app, shown here for UI structure)
       * You can uncomment this block to see how the min/max inputs would look.
       */}

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-4 bg-white border border-gray-200 rounded-xs shadow-lg z-10 w-64 flex flex-col gap-3">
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
