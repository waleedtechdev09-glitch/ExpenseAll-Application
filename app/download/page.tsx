import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DownloadPage from "@/components/download/DownloadPage";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("download");
}

export default function Download() {
  return <DownloadPage />;
}
