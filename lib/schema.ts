import { BRAND_INFO } from "@/config/navigation";
import { SITE_URL } from "@/config/site";
import type { BlogPost } from "@/lib/blogTypes";

type Json = Record<string, unknown>;

const CONTEXT = "https://schema.org";
const publisher = () => ({
  "@type": "Organization",
  name: BRAND_INFO.name,
  logo: { "@type": "ImageObject", url: `${SITE_URL}${BRAND_INFO.logoSrc}` },
});

/** Absolute URL for a site path or an image URL. */
const absolute = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

export function articleSchema(post: BlogPost): Json {
  const url = absolute(`/blog/${post.slug}`);
  return {
    "@context": CONTEXT,
    "@type": "Article",
    headline: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    ...(post.cover_image ? { image: [absolute(post.cover_image)] } : {}),
    ...(post.published_at ? { datePublished: post.published_at } : {}),
    dateModified: post.updated_at || post.published_at || undefined,
    author: { "@type": "Person", name: post.author },
    publisher: publisher(),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
