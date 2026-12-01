import type { Metadata } from "next";
import FeaturesPage from "@/components/features/FeaturesPage";

export const metadata: Metadata = {
  title: "Features | ExpenseAll",
  description:
    "Explore ExpenseAll features: add expenses manually, scan receipts with AI, record by voice, plan budgets, track offline and review spending reports.",
};

export default function Features() {
  return <FeaturesPage />;
}
