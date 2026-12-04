import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BlogPage from "@/components/blog/BlogPage";
import { getPublishedPosts } from "@/lib/blog";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("blog");
}

export default async function Blog() {
  const posts = await getPublishedPosts();
  return <BlogPage posts={posts} />;
}
