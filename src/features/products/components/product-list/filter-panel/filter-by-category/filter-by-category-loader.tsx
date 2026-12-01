import FilterByCategory from "./filter-by-category";
import { getCategories } from "@/src/features/categories/servicies/category-service";

async function FilterByCategoryLoader() {
  const categories = await getCategories();

  return <FilterByCategory categories={categories} />;
}

export default FilterByCategoryLoader;
