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
    <form onSubmit={handleSubmit} className="w-auto">
      <div className="flex w-125 flex-nowrap h-11">
        <div className="grow flex py-3 pl-4 justify-center items-center flex-nowrap border border-gray-3 rounded-l-[6px]">
          <svg
            className="w-6 h-6"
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
            className="w-full mx-2 bmr focus:outline-none"
            type="text"
            placeholder="Search"
          />
        </div>
        <button
          disabled={!query}
          className="bg-primary w-25 text-white rounded-r-[6px] h-full hover:bg-hard-primary transition"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchBar;
