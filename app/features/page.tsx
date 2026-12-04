import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import FeaturesPage from "@/components/features/FeaturesPage";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("features");
}

export default function Features() {
  return <FeaturesPage />;
}
