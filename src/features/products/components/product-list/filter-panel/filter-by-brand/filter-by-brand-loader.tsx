import { getBrands } from "@/src/features/brands/servicies/brand-service";
import FilterByBrand from "./filter-by-brand";

async function FilterByBrandLoader() {
  const brands = await getBrands();
  return <FilterByBrand brands={brands} />;
}

export default FilterByBrandLoader;
