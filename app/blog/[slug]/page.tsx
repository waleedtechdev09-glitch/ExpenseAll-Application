import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/blog/Markdown";
import { getPublishedPost, getPublishedPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/blogTypes";
import { extractFaqs } from "@/lib/markdownFaq";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import { getSavedContent } from "@/lib/content";
import { deepMerge } from "@/lib/deepMerge";
import { HERO_DATA } from "@/config/hero";
import { CalendarDays, ChevronRight, Clock } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

const SECTION_X = "px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24";
const PANEL =
  "rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)]";
const STORE_BUTTON =
  "flex items-center justify-center gap-3 w-full h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.02]";

/** Rough reading time from the Markdown body. */
const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).length / 200));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Article not found | ExpenseAll" };

  const title = post.seo_title || `${post.title} | ExpenseAll`;
  const description = post.seo_description || post.excerpt;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.published_at ?? undefined,
      images: post.cover_image ? [post.cover_image] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, allPosts, saved] = await Promise.all([
    getPublishedPost(slug),
    getPublishedPosts(),
    getSavedContent(),
  ]);
  if (!post) notFound();

  const hero = deepMerge(HERO_DATA, saved["hero"]);
  const morePosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 4);

  const faqs = extractFaqs(post.content);
  const category = post.tags[0];
  const otherTags = post.tags.slice(1);

  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-x-clip text-white">
      <JsonLd
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          ...(faqs.length ? [faqSchema(faqs)] : []),
        ]}
      />

      <section className={`relative w-full mt-18 lg:mt-4 ${SECTION_X} pt-16 sm:pt-20 lg:pt-28 pb-16 md:pb-24`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          {/* ---------- Main column ---------- */}
          <div className="lg:col-span-8 min-w-0">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-lato text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} className="shrink-0" />
              <Link href="/blog" className="hover:text-white transition-colors">Blogs</Link>
              <ChevronRight size={14} className="shrink-0" />
              <span className="text-white line-clamp-1">{post.title}</span>
            </nav>

            {/* Category */}
            {category && (
              <div className="mt-7">
                <span className="font-manrope text-xs font-bold uppercase tracking-wider text-cyan-400">{category}</span>
                <div className="mt-2 h-[3px] w-12 rounded-full bg-cyan-400" />
              </div>
            )}

            {/* Title */}
            <h1 className="mt-5 font-manrope text-3xl sm:text-4xl md:text-[44px] lg:text-[50px] font-bold tracking-tight leading-[1.12]">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="mt-7 pb-6 border-b border-white/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400/15 border border-cyan-400/30 font-manrope text-sm font-semibold text-cyan-300 uppercase">
                  {post.author.trim().charAt(0) || "E"}
                </span>
                <p className="font-lato text-sm text-slate-400">
                  Written by <span className="font-manrope font-semibold text-white capitalize">{post.author}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-lato text-sm text-slate-400">
                {post.published_at && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={15} className="text-cyan-400" />
                    {formatPostDate(post.published_at)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} className="text-cyan-400" />
                  {readingMinutes(post.content)} min read
                </span>
              </div>
            </div>

            {/* Cover image at its natural size: never cropped */}
            {post.cover_image && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0B2A5C]">
                <Image
                  src={post.cover_image}
                  alt={post.title}
                  width={1600}
                  height={900}
                  priority
                  className="w-full h-auto"
                  sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
                />
              </div>
            )}

            {/* Excerpt + body */}
            <article className="mt-10">
              {post.excerpt && (
                <p className="font-lato text-lg md:text-xl text-white/90 leading-relaxed mb-8">{post.excerpt}</p>
              )}
              <Markdown>{post.content}</Markdown>
            </article>

            {otherTags.length > 0 && (
              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2">
                <span className="font-lato text-sm text-slate-400 mr-1">Tags:</span>
                {otherTags.map((tag) => (
                  <span key={tag} className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* ---------- Sidebar ---------- */}
          <aside className="lg:col-span-4 lg:pt-44">
            <div className="lg:sticky lg:top-28 flex flex-col gap-6">
              {morePosts.length > 0 && (
                <div className={`${PANEL} p-5 sm:p-6`}>
                  <h2 className="font-manrope text-xl font-bold mb-5">News & Articles</h2>
                  <div className="flex flex-col gap-4">
                    {morePosts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/blog/${p.slug}`}
                        className="group flex gap-4 rounded-xl border border-white/5 bg-white/[0.04] p-3 transition hover:border-cyan-400/30 hover:bg-white/[0.07]"
                      >
                        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#0B2A5C]">
                          {p.cover_image && <Image src={p.cover_image} alt="" fill className="object-cover" sizes="96px" />}
                        </div>
                        <div className="min-w-0 flex flex-col">
                          <p className="font-manrope text-sm font-semibold text-white leading-snug line-clamp-2 group-hover:text-cyan-300">
                            {p.title}
                          </p>
                          {p.excerpt && <p className="font-lato text-xs text-slate-400 mt-1 line-clamp-1">{p.excerpt}</p>}
                          <span className="font-lato text-xs text-cyan-400 underline underline-offset-2 mt-1.5">See more</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className={`${PANEL} p-5 sm:p-6`}>
                <h2 className="font-manrope text-xl font-bold">
                  Track Expenses with{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">ExpenseAll</span>
                </h2>
                <p className="font-lato text-slate-300 text-sm leading-relaxed mt-3 mb-5">
                  Record expenses, scan receipts with AI and plan your monthly budget in one simple app.
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3">
                  <a href={hero.playStoreUrl} target="_blank" rel="noopener noreferrer" className={STORE_BUTTON}>
                    <Image src={hero.playStoreBadge} alt="" width={22} height={22} className="object-contain" />
                    <span className="flex flex-col items-start leading-none">
                      <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
                      <span className="text-[14px] font-medium text-white mt-0.5">Google Play</span>
                    </span>
                  </a>
                  <a href={hero.appStoreUrl} target="_blank" rel="noopener noreferrer" className={STORE_BUTTON}>
                    <Image src={hero.appStoreBadge} alt="" width={22} height={22} className="object-contain" />
                    <span className="flex flex-col items-start leading-none">
                      <span className="text-[8px] tracking-wider text-white">Download on the</span>
                      <span className="text-[14px] font-medium text-white mt-0.5">App Store</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
