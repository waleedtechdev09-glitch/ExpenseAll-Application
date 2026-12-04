import { createServerSupabase } from "@/lib/supabaseServer";
import type { SavedContent } from "@/lib/contentRegistry";

/** All saved site content, keyed by section. Falls back to {} (code defaults) on any error. */
export async function getSavedContent(): Promise<SavedContent> {
  try {
    const { data, error } = await createServerSupabase()
      .from("site_content")
      .select("key, data");
    if (error || !data) return {};
    return Object.fromEntries(data.map((row) => [row.key, row.data]));
  } catch {
    return {};
  }
}
