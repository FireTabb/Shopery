"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

function SearchBar() {
  const [query, setQuery] = useState("");

  //   const searchParams = useSearchParams();
  //   const pathname = usePathname();
  const router = useRouter();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setQuery(e.target.value);
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/products?search=${encodeURIComponent(query.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full sm:w-auto">
      <div className="flex w-full sm:w-64 lg:w-125 flex-nowrap h-10 sm:h-11">
        <div className="grow flex py-3 pl-3 sm:pl-4 justify-center items-center flex-nowrap border border-gray-3 rounded-l-[6px] min-w-0">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            value={query}
            onChange={handleChange}
            className="w-full mx-2 bmr focus:outline-none min-w-0"
            type="text"
            placeholder="Search"
          />
        </div>
        <button
          disabled={!query}
          className="bg-primary w-20 sm:w-25 text-white rounded-r-[6px] h-full hover:bg-hard-primary transition bss shrink-0"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
