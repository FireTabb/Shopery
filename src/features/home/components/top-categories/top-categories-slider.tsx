"use client";

import useEmblaCarousel from "embla-carousel-react";
import CategoryCard from "./category-card";

import type { CategoryWithProductCount } from "@/src/features/categories/servicies/category-service";

type TopCategoriesSliderProps = {
  topTenCategories: CategoryWithProductCount[];
};

function TopCategoriesSlider({ topTenCategories }: TopCategoriesSliderProps) {
  // برای اینکه در دسکتاپ 6 تا و در موبایل کمتر نمایش داده شود، میتوانید breakpoints اضافه کنید
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, slidesToScroll: 1 });

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();

  if (!topTenCategories) return null;

  return (
      <div className="embla relative">
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container flex">
            {topTenCategories.map((category) => {
              return (
                <div
                  key={category.id}
                  className="flex flex-[0_0_50%] md:flex-[0_0_25%] lg:flex-[0_0_calc(100%/6)] min-w-0 px-2"
                >
                  <CategoryCard
                    productCount={category.productCount}
                    title={category.name}
                    imageSrc={category.image_url}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <button
          className="embla__prev absolute top-1/2 -translate-y-1/2 -left-15 bg-white rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer z-10"
          onClick={goToPrev}
        >
          ←
        </button>
        <button
          className="embla__next absolute top-1/2 -translate-y-1/2 -right-15 bg-white rounded-full w-10 h-10 shadow-md flex items-center justify-center cursor-pointer z-10"
          onClick={goToNext}
        >
          →
        </button>
      </div>
  );
}

export default TopCategoriesSlider;
