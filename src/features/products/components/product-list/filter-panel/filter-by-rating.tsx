import { ChevronDown } from "lucide-react";

function FilterByRating() {
  // Sample data for rating
  const ratings = [1, 2, 3, 4, 5];
  return (
    <div className="relative w-full sm:w-auto">
      <select className="appearance-none border border-gray-300 rounded-xs px-4 py-2 pr-10 text-sm text-gray-700 bg-white outline-none focus:border-primary w-full sm:min-w-[160px] cursor-pointer">
        <option value="" disabled>
          Select Rating
        </option>
        {ratings.map((rate) => (
          <option key={rate} value={rate}>
            {rate} Star{rate > 1 ? "s" : ""}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
}

export default FilterByRating;
