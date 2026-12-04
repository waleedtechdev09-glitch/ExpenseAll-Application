import { createServerSupabase } from "@/lib/supabaseServer";
import type { BlogPost, BlogPostSummary } from "@/lib/blogTypes";

const SUMMARY_COLUMNS = "id, slug, title, excerpt, cover_image, author, tags, featured, published_at";

export async function getPublishedPosts(): Promise<BlogPostSummary[]> {
  try {
    const { data, error } = await createServerSupabase()
      .from("blog_posts")
      .select(SUMMARY_COLUMNS)
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error) return [];
    return (data ?? []) as BlogPostSummary[];
  } catch {
    return [];
  }
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  try {
    const { data, error } = await createServerSupabase()
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (error) return null;
    return data as BlogPost | null;
  } catch {
    return null;
  }
}
