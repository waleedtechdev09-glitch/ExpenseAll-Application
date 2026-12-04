import type { Metadata } from "next";
import { SEO, type SeoPage } from "@/config/seo";
import { deepMerge } from "@/lib/deepMerge";
import { getSavedContent } from "@/lib/content";

/** Page metadata from the admin "SEO" section, falling back to config/seo.ts. */
export async function pageMetadata(page: SeoPage): Promise<Metadata> {
  const seo = deepMerge(SEO, (await getSavedContent())["seo"]);
  const { title, description } = seo[page];
  return { title, description };
}
