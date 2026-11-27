"use client";

import useEmblaCarousel from "embla-carousel-react";
import { HeroSlide } from "./hero-slide";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";
import Features from "./features";

function HomeHero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const goToPrev = () => emblaApi?.scrollPrev();
  const goToNext = () => emblaApi?.scrollNext();
  const goTo = (index: number) => emblaApi?.scrollTo(index);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.plugins().autoplay?.play();

    const onInit = () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onInit();

    emblaApi.on("reInit", onInit);
    emblaApi.on("select", onSelect);

    return () => {
      emblaApi.off("reInit", onInit);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <>
      <div className="bg-green-gray-05">
        <div className="wrapper">
          <div className="embla relative">
            <div className="embla__viewport" ref={emblaRef}>
              <div className="embla__container">
                <div className="embla__slide">
                  <HeroSlide
                    image="/images/Image.png"
                    description="Free shipping on all your order. we deliver, you enjoy"
                    title="Fresh & Healthy Organic Food"
                  />
                </div>
                <div className="embla__slide">
                  <HeroSlide
                    image="/images/Image.png"
                    description="Free shipping on all your order. we deliver, you enjoy"
                    title="Best Price, Best Servicies"
                  />
                </div>{" "}
                <div className="embla__slide">
                  <HeroSlide
                    image="/images/Image.png"
                    description="Free shipping on all your order. we deliver, you enjoy"
                    title="Healthy life with Healthy Food"
                  />
                </div>
              </div>
            </div>

            <button className="embla__prev absolute top-1/2 -left-15" onClick={goToPrev}>
              ←
            </button>
            <button className="embla__next absolute top-1/2 bottom-0 -right-15" onClick={goToNext}>
              →
            </button>

            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === selectedIndex
                      ? "bg-primary scale-110"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="py-30"></div>
      </div>
      <Features />
    </>
  );
}

export default HomeHero;
