import { getTags } from "@/src/features/tags/servicies/tag-service";
import FilterByTag from "./filter-by-tag";
import { AppError } from "@/src/lib/errors/app-error";
import { getErrorMessage } from "@/src/lib/errors/get-error-message";

async function FilterByTagLoader() {
  let tags;
  try {
    tags = await getTags();
  } catch (error) {
    if (error instanceof AppError)
      return <p className="text-red-500 bsm">{getErrorMessage(error.code)}</p>;

    throw error;
  }

  return <FilterByTag tags={tags} />;
}

export default FilterByTagLoader;
