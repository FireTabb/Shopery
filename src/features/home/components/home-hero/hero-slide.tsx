import Image from "next/image";
import React from "react";
import { IconButton } from "@/src/components/ui/icon-button";
import Link from "next/link";

export interface HeroSlideProps {
  image: string;
  title: string;
  subtitle?: React.ReactNode;
  description: string;
  badgeText?: string;
}

export function HeroSlide({
  image,
  title,
  subtitle,
  description,
  badgeText = "WELCOME TO SHOPERY",
}: HeroSlideProps) {
  return (
    <div className="w-full overflow-hidden bg-transparent">
      <div className="px-4 sm:px-6 lg:px-0 lg:wrapper py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* Image Section */}
          <div className="flex justify-center lg:justify-start relative w-full h-75 md:h-100 lg:h-125">
            <Image
              src={image}
              alt={title}
              fill
              className="object-contain object-center lg:object-left"
              priority
            />
          </div>

          {/* Content Section */}
          <div className="flex flex-col items-start gap-3 lg:gap-5">
            {/* Badge */}
            {badgeText && (
              <span className="bts lg:bsm text-primary tracking-wider uppercase">{badgeText}</span>
            )}

            {/* Title */}
            <h1 className="h3s lg:d1s text-gray-9 leading-tight">{title}</h1>

            {/* Subtitle */}
            {subtitle && <div className="bls text-gray-9 mt-1">{subtitle}</div>}

            {/* Description */}
            <p className="bmr text-gray-5 max-w-md mt-1">{description}</p>

            {/* CTA Button */}
            <Link href={"/products"}>
              <IconButton>Shop Now </IconButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
