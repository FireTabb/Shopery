"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import type { DatabaseTag } from "@/src/features/tags/servicies/tag-service";

type FilterByTagProps = {
  tags: DatabaseTag[];
};

function FilterByTag({ tags }: FilterByTagProps) {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const selectedTags = searchParams.getAll("tags");

  function handleSelect(tag: string) {
    const params = new URLSearchParams(searchParams);
    params.delete("page");

    const selectedTags = params.getAll("tags");
    if (selectedTags.includes(tag)) {
      params.delete("tags", tag);
    } else {
      params.append("tags", tag);
    }

    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="relative w-full flex flex-wrap gap-2 sm:w-auto">
      {tags.map((tag) => {
        const isActive = selectedTags.includes(tag.name);

        return (
          <button
            key={tag.id}
            onClick={() => handleSelect(tag.name)}
            aria-pressed={isActive}
            value={tag.name}
            className={`rounded-2xl bsr px-4 py-1.5 hover:bg-soft-primary hover:text-white ${isActive ? "bg-primary text-white" : "bg-gray-05"}`}
          >
            {tag.name}
          </button>
        );
      })}
    </div>
  );
}

export default FilterByTag;
