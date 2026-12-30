import { getCategoriesWithProductCount } from "@/src/features/categories/services/category-service";
import TopCategoriesSlider from "./top-categories-slider";
import { SectionHeader } from "../section-header";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function TopCategory() {
  let categories;
  try {
    categories = await getCategoriesWithProductCount();
  } catch (error) {
    if (error instanceof AppError)
      return (
        <section className="wrapper mt-16 md:mt-35 flex items-center flex-col">
          <p className="text-red-500">{getErrorMessage(error.code)}</p>
        </section>
      );

    throw error;
  }

  return (
    <section>
      <div className="bg-[#F2F5F3]">
        <div className="py-10 md:py-20 wrapper">
          <SectionHeader header="Shop by Top Categories" href="/products" />
          <TopCategoriesSlider topTenCategories={categories.slice(0, 10)} />
        </div>
      </div>
    </section>
  );
}

export default TopCategory;
