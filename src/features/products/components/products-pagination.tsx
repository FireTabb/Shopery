"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

import Link from "next/link";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Fragment, useEffect } from "react";

type ProductsPaginationProps = {
  currentPage: number;
  totalPages: number;
  invalidPage: boolean;
};

function ProductsPagination({ currentPage, totalPages, invalidPage }: ProductsPaginationProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // if page number was more than total number, we send user to the page 1
  useEffect(() => {
    if (!invalidPage) return;
    const params = new URLSearchParams(searchParams.toString());
    params.delete("page");
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname);
  }, [invalidPage, pathname, router, searchParams]);

  // handling page changes
  function handlePageChange(page: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    router.push(`${pathname}?${params.toString()}`);
  }

  // handling ellipsis and visible pages
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const visiblePages = pages.filter(
    (page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1,
  );

  return (
    <Pagination>
      <PaginationContent className="bmr">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage - 1);
            }}
            tabIndex={currentPage <= 1 ? -1 : undefined}
            className={`rounded-full mr-4 border border-gray-4 ${currentPage <= 1 ? "pointer-events-none opacity-50" : ""}`}
            text=""
          />
        </PaginationItem>
        {visiblePages.map((page, index) => {
          const previousPage = visiblePages[index - 1];

          return (
            <Fragment key={page}>
              {previousPage && page - previousPage > 1 && (
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
              )}

              <PaginationItem>
                <PaginationLink
                  href="#"
                  isActive={currentPage === page}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(page);
                  }}
                  className={`rounded-full text-gray-6 ${currentPage === page ? "bg-primary text-white hover:bg-soft-primary" : "bg-white"}`}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            </Fragment>
          );
        })}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handlePageChange(currentPage + 1);
            }}
            tabIndex={currentPage >= totalPages ? -1 : undefined}
            className={`rounded-full ml-4 border border-gray-4 ${currentPage >= totalPages ? "pointer-events-none opacity-50" : ""}`}
            text=""
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default ProductsPagination;
