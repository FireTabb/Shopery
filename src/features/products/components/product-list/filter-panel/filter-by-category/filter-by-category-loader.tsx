import { AppError } from "@/src/lib/errors/app-error";
import FilterByCategory from "./filter-by-category";
import { getCategories } from "@/src/features/categories/servicies/category-service";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function FilterByCategoryLoader() {
  let categories;
  try {
    categories = await getCategories();
  } catch (error) {
    if (error instanceof AppError)
      return <p className="text-red-500 bsm">{getErrorMessage(error.code)}</p>;

    throw error;
  }

  return <FilterByCategory categories={categories} />;
}

export default FilterByCategoryLoader;
