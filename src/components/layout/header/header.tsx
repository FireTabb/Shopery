import TopBar from "./top-bar";
import NavigationMenu from "./navigation-menu";
import SearchBar from "./search-bar";
import ActionButtons from "./action-buttons";
import { Suspense } from "react";
import AppBreadcrumb from "./app-breadcrumb";
import Image from "next/image";
import Link from "next/link";
import ActionButtonsSkeleton from "./action-buttons-skeleton";

function Header() {
  return (
    <>
      <header className="w-full font-poppins">
        {/* Top Bar - location */}
        <TopBar />

        {/* Main Header */}
        <div className="bg-white border-b border-gray-1">
          <div className="container mx-auto max-w-330 px-4 py-3 lg:py-4">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 sm:gap-4">
              {/* Left: mobile hamburger + mobile logo / desktop nav */}
              <div className="flex items-center gap-2 sm:gap-3">
                <NavigationMenu />
                {/* Mobile logo - shown only below sm */}
                <Link href="/" className="flex items-center gap-2 sm:hidden">
                  <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                  <span className="text-[18px] font-bold text-gray-9 font-poppins tracking-tight">
                    Shopery
                  </span>
                </Link>
              </div>

              {/* Search bar - full width on mobile (wraps), auto on sm+ */}
              <div className="order-3 w-full sm:order-0 sm:w-auto">
                <SearchBar />
              </div>

              {/* Action Icons */}
              <div className="order-2 sm:order-0">
                <Suspense fallback={<ActionButtonsSkeleton />}>
                  <ActionButtons />
                </Suspense>
              </div>
            </div>
          </div>
        </div>

        <Suspense
          fallback={
            <Image
              src={"/images/Breadcrumbs.png"}
              alt=""
              width={1920}
              height={200}
              className="w-full h-16 sm:h-24 md:h-32 lg:h-50 object-cover"
            />
          }
        >
          <AppBreadcrumb />
        </Suspense>
      </header>
    </>
  );
}

export default Header;
