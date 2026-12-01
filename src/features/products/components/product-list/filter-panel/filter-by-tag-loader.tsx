import { getTags } from "@/src/features/tags/servicies/tag-service";
import FilterByTag from "./filter-by-tag";

async function FilterByTagLoader() {
  const tags = await getTags();

  return <FilterByTag tags={tags} />;
}

export default FilterByTagLoader;
