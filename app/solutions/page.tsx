import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionsPage from "@/components/solutions/SolutionsPage";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("solutions");
}

export default function Solutions() {
  return <SolutionsPage />;
}
