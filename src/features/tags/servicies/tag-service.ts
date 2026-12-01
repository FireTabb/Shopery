import { createClient } from "@/src/lib/supabase/server";
import { QueryData } from "@supabase/supabase-js";

const TAG_SELECT = `
    id,
    name,
    created_at
`;

type SupabaseClient = Awaited<ReturnType<typeof createClient>>;

const getTagQuery = (supabase: SupabaseClient) => supabase.from("tags").select(TAG_SELECT);

export type DatabaseTag = QueryData<ReturnType<typeof getTagQuery>>[number];

// Fetch tags
export async function getTags() {
  const supabase = await createClient();
  const { data, error } = await getTagQuery(supabase);

  if (error) throw new Error("Could not fetch Tags.");

  return data;
}

// Fetch tags with name
export async function getTagIdByNames(names: string[]) {
  const supabase = await createClient();

  const { data, error } = await supabase.from("tags").select("id").in("name", names);

  if (error) throw new Error("Could not fetch tag IDs.");

  return data.map((tag) => tag.id);
}
