"use client";

import { useSearchParams } from "next/navigation";
import type { DatabaseTag } from "@/src/features/tags/servicies/tag-service";
import { useUpdateFilters } from "@/src/features/products/hooks/use-update-filters";

type FilterByTagProps = {
  tags: DatabaseTag[];
};

function FilterByTag({ tags }: FilterByTagProps) {
  const searchParams = useSearchParams();
  const { updateFilters } = useUpdateFilters();

  const selectedTags = searchParams.getAll("tags");

  function handleSelect(tag: string) {
    const nextTags = selectedTags.includes(tag)
      ? selectedTags.filter((item) => item !== tag)
      : [...selectedTags, tag];

    updateFilters({ tags: nextTags });
  }

  return (
    <div className="relative w-full flex flex-wrap gap-2 sm:w-auto">
      {tags.map((tag) => {
        const isActive = selectedTags.includes(tag.name);

        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => handleSelect(tag.name)}
            aria-pressed={isActive}
            className={`rounded-2xl bsr px-4 py-1.5 hover:bg-soft-primary hover:text-white ${
              isActive ? "bg-primary text-white" : "bg-gray-05"
            }`}
          >
            {tag.name}
          </button>
        );
      })}
    </div>
  );
}

export default FilterByTag;
