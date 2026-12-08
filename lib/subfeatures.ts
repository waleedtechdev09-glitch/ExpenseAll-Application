import { getSavedContent } from "@/lib/content";
import { deepMerge } from "@/lib/deepMerge";
import { HERO_DATA, type HeroConfig } from "@/config/hero";
import { SUBFEATURES, type SubFeature } from "@/config/subfeatures";

/** Sub-feature pages and the store links, merged with admin-saved content. */
export async function getSubFeatures(): Promise<{ items: SubFeature[]; hero: HeroConfig }> {
  const saved = await getSavedContent();
  return {
    items: deepMerge(SUBFEATURES, saved["subfeatures"]),
    hero: deepMerge(HERO_DATA, saved["hero"]),
  };
}
