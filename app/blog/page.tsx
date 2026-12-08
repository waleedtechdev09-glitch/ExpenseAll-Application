import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import BlogPage from "@/components/blog/BlogPage";
import { getPublishedPosts } from "@/lib/blog";
import { breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("blog");
}

export default async function Blog() {
  const posts = await getPublishedPosts();
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blog" },
        ])}
      />
      <BlogPage posts={posts} />
    </>
  );
}
