import FilterByCategoryLoader from "./filter-by-category/filter-by-category-loader";
import FilterByPrice from "./filter-by-price";
import FilterByRating from "./filter-by-rating";
import SortBy from "./sort-by";
import { Suspense } from "react";
import RemoveActiveFilters from "./remove-active-filters";
import FilterByBrandLoader from "./filter-by-brand/filter-by-brand-loader";
import FilterByTagLoader from "./filter-by-tag/filter-by-tag-loader";
import { ProductSearchParams } from "../../../schemas/product-filters-schema";

type FilterPanelProps = {
  params: ProductSearchParams;
  foundProductsCount: number;
};

async function FilterPanel({ params, foundProductsCount }: FilterPanelProps) {
  const filters = Object.entries(params);

  return (
    <div className="w-full mb-8 border-b border-gray-200 pb-4 bsr bg-white">
      {/* --- TOP ROW: FILTERS AND SORTING --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 py-4">
        {/* --- LEFT SIDE: FILTER DROPDOWNS --- */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* --- Category Select --- */}
          <Suspense fallback={<p>loading categories...</p>}>
            <FilterByCategoryLoader />
          </Suspense>

          <Suspense fallback={<p>loading brands...</p>}>
            <FilterByBrandLoader />
          </Suspense>

          {/* --- Price Range Filter (Custom UI for Min/Max) --- */}
          <FilterByPrice />

          {/* --- Rating Select --- */}
          <FilterByRating />
        </div>

        {/* --- RIGHT SIDE: SORT BY --- */}
        <SortBy />
      </div>
      <Suspense fallback={<p>loading tags...</p>}>
        <div className="flex flex-wrap mb-5 items-center gap-3 bgs w-full lg:w-auto">
          tags:
          <FilterByTagLoader />
        </div>
      </Suspense>

      {/* --- BOTTOM ROW: ACTIVE FILTERS AND RESULTS COUNT --- */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-2">
        {/* --- ACTIVE FILTERS TAGS --- */}
        <RemoveActiveFilters filters={filters} />

        {/* --- RESULTS COUNT --- */}
        <div className="text-sm text-gray-600 whitespace-nowrap">
          <span className="bsm text-gray-900">{foundProductsCount}</span> Results found.
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
