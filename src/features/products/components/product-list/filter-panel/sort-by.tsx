import { ChevronDown } from "lucide-react";

function SortBy() {
  return (
    <div className="w-full lg:w-auto">
      <div className="relative w-full lg:w-auto">
        <select className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 text-sm text-gray-700 bg-white outline-none focus:border-primary w-full lg:min-w-[160px] cursor-pointer">
          <option value="latest">Sort by: Latest</option>
          <option value="oldest">Sort by: Oldest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}

export default SortBy;
