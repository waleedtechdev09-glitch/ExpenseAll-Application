import type { Metadata } from "next";
import SolutionsPage from "@/components/solutions/SolutionsPage";

export const metadata: Metadata = {
  title: "Solutions | ExpenseAll",
  description:
    "ExpenseAll solutions for students, households and everyday expense tracking, including budgets, receipt scanning, voice entry and offline tracking.",
};

export default function Solutions() {
  return <SolutionsPage />;
}
