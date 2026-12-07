import TopBar from "./top-bar";
import NavigationMenu from "./navigation-menu";
import SearchBar from "./search-bar";
import ActionButtons from "./action-buttons";
import { Suspense } from "react";

function Header() {
  return (
    <header className="w-full font-poppins">
      {/* Top Bar - location */}
      <TopBar />

      {/* Main Header */}
      <div className="bg-white border-b border-gray-1">
        <div className="container mx-auto max-w-330 px-4 py-4 flex items-center justify-between gap-4">
          {/* Navigation (Desktop) */}
          <NavigationMenu />

          {/* search bar */}
          <Suspense fallback={<p>Loading ...</p>}>
            <SearchBar />
          </Suspense>

          {/* Action Icons */}
          <Suspense fallback={<p>Loading ...</p>}>
            <ActionButtons />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

export default Header;
