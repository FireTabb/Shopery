import { getBrands } from "@/src/features/brands/servicies/brand-service";
import FilterByBrand from "./filter-by-brand";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function FilterByBrandLoader() {
  let brands;
  try {
    brands = await getBrands();
  } catch (error) {
    if (error instanceof AppError)
      return <p className="text-red-500 bsm">{getErrorMessage(error.code)}</p>;

    throw error;
  }

  return <FilterByBrand brands={brands} />;
}

export default FilterByBrandLoader;
