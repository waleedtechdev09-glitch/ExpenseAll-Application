import type { Metadata } from "next";
import DownloadPage from "@/components/download/DownloadPage";

export const metadata: Metadata = {
  title: "Download | ExpenseAll",
  description:
    "Download ExpenseAll expense tracker for Android on Google Play or iPhone on the App Store. Track spending, manage income and plan your monthly budget.",
};

export default function Download() {
  return <DownloadPage />;
}
