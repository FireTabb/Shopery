"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem as BreadcrumbItemUI,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { generateBreadcrumbs } from "@/src/lib/breadcrumb/breadcrumb-utils";
import React from "react";

export default function AppBreadcrumb() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  const items = generateBreadcrumbs(pathname);

  return (
    <div className="w-full relative">
      <Image
        src={"/images/Breadcrumbs.png"}
        alt=""
        width={1920}
        height={200}
        className="w-full h-16 sm:h-24 md:h-32 lg:h-50 object-cover"
      />
      <Breadcrumb className="absolute wrapper top-1/2 -translate-y-1/2">
        <BreadcrumbList>
          {items.map((item, index) => (
            <React.Fragment key={item.href}>
              {index > 0 && <BreadcrumbSeparator />}

              <BreadcrumbItemUI>
                {item.isCurrentPage ? (
                  <BreadcrumbPage className="text-primary">{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink className="text-gray-4 hover:text-white" href={item.href}>
                    {item.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItemUI>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>{" "}
    </div>
  );
}
