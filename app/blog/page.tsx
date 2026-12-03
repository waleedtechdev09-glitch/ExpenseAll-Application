import type { Metadata } from "next";
import BlogPage from "@/components/blog/BlogPage";

export const metadata: Metadata = {
  title: "Blog | ExpenseAll",
  description:
    "Money management tips and guides from ExpenseAll: track daily expenses, create a monthly budget and manage your money with simple steps.",
};

export default function Blog() {
  return <BlogPage />;
}
