"use client";

import { createContext, useContext, useMemo } from "react";
import { deepMerge } from "@/lib/deepMerge";
import { CONTENT_SECTIONS, type ContentKey, type ContentOf, type SavedContent } from "@/lib/contentRegistry";

const ContentContext = createContext<SavedContent>({});

export function ContentProvider({
  value,
  children,
}: {
  value: SavedContent;
  children: React.ReactNode;
}) {
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

/** Editable content for a section: saved admin values merged over the code defaults. */
export function useContent<K extends ContentKey>(key: K): ContentOf<K> {
  const saved = useContext(ContentContext)[key];
  return useMemo(
    () => deepMerge(CONTENT_SECTIONS[key].defaults as ContentOf<K>, saved),
    [key, saved]
  );
}
