import { getCategoriesWithProductCount } from "@/src/features/categories/servicies/category-service";
import TopCategoriesSlider from "./top-categories-slider";
import { SectionHeader } from "../section-header";

async function TopCategory() {
  const categories = await getCategoriesWithProductCount();

  return (
    <section>
      <div className="bg-[#F2F5F3]">
        <div className="py-20 wrapper">
          <SectionHeader header="Shop by Top Categories" href="/" />
          <TopCategoriesSlider topTenCategories={categories.slice(0, 10)} />
        </div>
      </div>
    </section>
  );
}

export default TopCategory;
