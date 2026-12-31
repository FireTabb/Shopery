"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import type { ProductImage } from "../../../types/product";
import { ChevronDown, ChevronUp } from "lucide-react";

type ProductDetailsImageGalleryProps = {
  images: ProductImage[];
};

function ProductDetailsImageGallery({ images }: ProductDetailsImageGalleryProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    dragFree: true,
    containScroll: "keepSnaps",
    axis: "y",
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi || !emblaThumbsApi) return;

    const handleSelect = () => {
      const index = emblaApi.selectedScrollSnap();
      setSelectedIndex(index);
      emblaThumbsApi.scrollTo(index);
    };
    handleSelect();

    emblaApi.on("select", handleSelect);
    emblaApi.on("reInit", handleSelect);

    return () => {
      emblaApi.off("select", handleSelect);
      emblaApi.off("reInit", handleSelect);
    };
  }, [emblaApi, emblaThumbsApi]);

  function onThumbClick(index: number) {
    if (!emblaApi) return;
    emblaApi.scrollTo(index);
  }

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex gap-3 sm:gap-4 lg:gap-6">
      {/* Thumbnails Sidebar */}
      <div className="flex flex-col items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={scrollPrev}
          className="p-1 text-gray-400 hover:text-primary transition-colors"
        >
          <ChevronUp className="w-5 h-5" />
        </button>

        {/* Embla Thumbs Viewport */}
        <div className="overflow-hidden h-75 lg:h-100" ref={emblaThumbsRef}>
          {/*
            FIX: Removed 'h-full' from the inner container.
            It must grow naturally to allow Embla to calculate the scroll height.
          */}
          <div className="flex flex-col gap-2 sm:gap-3">
            {images.map((image, index) => (
              <button
                type="button"
                key={index}
                onClick={() => onThumbClick(index)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-lg overflow-hidden border-2 transition-all flex-[0_0_auto] ${
                  selectedIndex === index
                    ? "border-primary"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.altText || image.imageUrl}
                  fill
                  className="object-cover p-1"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={scrollNext}
          className="p-1 text-gray-400 hover:text-primary transition-colors"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Display */}
      <div
        className="flex-1 flex items-center justify-center bg-gray-50 rounded-xl overflow-hidden"
        ref={emblaRef}
      >
        <div className="flex w-full h-full">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative flex-[0_0_100%] min-w-0 h-full flex items-center justify-center p-4"
            >
              <Image
                className="object-contain mix-blend-multiply w-auto h-auto max-h-100"
                src={image.imageUrl}
                alt={image.altText || image.imageUrl}
                priority={index === 0}
                width={800}
                height={600}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsImageGallery;
