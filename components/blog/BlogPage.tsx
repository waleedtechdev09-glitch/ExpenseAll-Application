"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useContent } from "@/components/ContentProvider";
import RichText from "@/components/RichText";
import { FALLBACK_GUIDES } from "@/config/blog";
import { formatPostDate, type BlogPostSummary } from "@/lib/blogTypes";
import RevealOnScroll from "@/components/features/RevealOnScroll";

const GRADIENT_TEXT =
  "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold";

const PANEL =
  "rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)]";

const STORE_BUTTON =
  "flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]";

const SectionHeading = ({
  before,
  highlight,
  after,
  subtitle,
  align = "center",
}: {
  before: string;
  highlight: string;
  after?: string;
  subtitle?: string;
  align?: "center" | "left";
}) => (
  <div
    className={`mb-10 md:mb-12 ${
      align === "center" ? "text-center max-w-4xl mx-auto" : "text-left"
    }`}
  >
    <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
      {before} <span className={GRADIENT_TEXT}>{highlight}</span>
      {after ? ` ${after}` : ""}
    </h2>
    {subtitle && (
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4 max-w-3xl">
        {subtitle}
      </p>
    )}
  </div>
);

// ---------- Shared ----------

const CARD_BACKGROUNDS = [
  "linear-gradient(135deg,#1E4FA8 0%,#0B2A5C 100%)",
  "linear-gradient(135deg,#4B3FA0 0%,#1B1F5E 100%)",
  "linear-gradient(135deg,#1C6FA0 0%,#0B2A5C 100%)",
];

const StoreButtons = ({ center = false }: { center?: boolean }) => {
  const hero = useContent("hero");
  return (
    <div className={`flex flex-row flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>
      <a href={hero.playStoreUrl} target="_blank" rel="noopener noreferrer" className={STORE_BUTTON}>
        <Image src={hero.playStoreBadge} alt="" width={24} height={24} className="object-contain" />
        <span className="flex flex-col items-start leading-none">
          <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
          <span className="text-[16px] font-medium text-white mt-0.5">Google Play</span>
        </span>
      </a>
      <a href={hero.appStoreUrl} target="_blank" rel="noopener noreferrer" className={STORE_BUTTON}>
        <Image src={hero.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
        <span className="flex flex-col items-start leading-none">
          <span className="text-[8px] tracking-wider text-white">Download on the</span>
          <span className="text-[16px] font-medium text-white mt-0.5">App Store</span>
        </span>
      </a>
    </div>
  );
};

// ---------- Sections ----------

const BlogHero = () => {
  const blog = useContent("blog");
  return (
    <section className="relative w-full mt-18 lg:mt-4 text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-8 sm:pb-10">
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
          <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
            {blog.heroTitleLine1} <span className="block">{blog.heroTitleLine2} </span>
            <span className="block text-cyan-400 font-bold">{blog.heroTitleHighlight}</span>
          </h1>

          {blog.heroParagraphs.map((text, i) => (
            <p
              key={i}
              className={`font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl ${
                i === blog.heroParagraphs.length - 1 ? "mb-8" : "mb-4"
              }`}
            >
              <RichText text={text} />
            </p>
          ))}

          <StoreButtons />
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-[380px] sm:h-[460px] lg:h-[500px] xl:h-[600px] lg:col-span-5 xl:col-span-6"
        >
          <div
            className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[420px] lg:h-[420px] rounded-full blur-[110px] opacity-30 pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)" }}
          />
          <div className="today-float absolute inset-0 z-10">
            <Image
              src={blog.heroImage}
              alt="ExpenseAll app screens"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/** Card for a static guide (shown only until real posts exist). */
const GuideCard = ({ guide, index }: { guide: (typeof FALLBACK_GUIDES)[number]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
    whileHover={{ y: -6 }}
    className={`${PANEL} overflow-hidden flex flex-col`}
  >
    <div
      className="relative overflow-hidden"
      style={{ height: 208, background: CARD_BACKGROUNDS[index % CARD_BACKGROUNDS.length] }}
    >
      <div className="absolute left-1/2 -translate-x-1/2 h-[460px]" style={{ top: 48, width: 240 }}>
        <div className="today-float relative w-full h-full" style={{ animationDelay: `${index * 0.6}s` }}>
          <Image src={guide.image} alt="" fill className="object-contain object-top" sizes="170px" />
        </div>
      </div>
    </div>
    <div className="px-5 py-4 md:px-6 md:py-4 flex flex-col gap-1.5">
      <h3 className="font-manrope text-base md:text-lg font-semibold text-white">{guide.title}</h3>
      <p className="font-lato text-slate-300 text-sm leading-relaxed">{guide.description}</p>
    </div>
  </motion.div>
);

/** Card for a published blog post. */
const PostCard = ({ post, index }: { post: BlogPostSummary; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay: (index % 3) * 0.15, ease: "easeOut" }}
    whileHover={{ y: -6 }}
    className={`${PANEL} overflow-hidden`}
  >
    <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
      <div
        className="relative overflow-hidden"
        style={{ height: 208, background: CARD_BACKGROUNDS[index % CARD_BACKGROUNDS.length] }}
      >
        {post.cover_image && (
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-contain p-3"
            sizes="(min-width: 768px) 33vw, 100vw"
          />
        )}
      </div>
      <div className="px-5 py-4 md:px-6 md:py-5 flex flex-col gap-2 grow">
        {post.published_at && (
          <span className="font-lato text-xs text-cyan-300/80">{formatPostDate(post.published_at)}</span>
        )}
        <h3 className="font-manrope text-base md:text-lg font-semibold text-white">{post.title}</h3>
        <p className="font-lato text-slate-300 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
        <span className="mt-auto pt-2 font-lato text-sm text-cyan-400">Read article →</span>
      </div>
    </Link>
  </motion.div>
);

const GuidesSection = ({ posts }: { posts: BlogPostSummary[] }) => {
  const blog = useContent("blog");
  const featured = posts.filter((p) => p.featured).slice(0, 3);
  // Featured posts first, then the newest others, so the row is always full (3 per row).
  const top = [...featured, ...posts.filter((p) => !featured.includes(p))].slice(0, 3);
  const rest = posts.filter((p) => !top.includes(p));

  return (
    <>
      <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            align="left"
            before={blog.guidesTitle}
            highlight={blog.guidesHighlight}
            subtitle={blog.guidesSubtitle}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {posts.length
              ? top.map((post, i) => <PostCard key={post.id} post={post} index={i} />)
              : FALLBACK_GUIDES.map((guide, i) => <GuideCard key={guide.title} guide={guide} index={i} />)}
          </div>
        </div>
      </section>

      {rest.length > 0 && (
        <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
          <div className="max-w-7xl mx-auto">
            <SectionHeading align="left" before={blog.latestTitle} highlight={blog.latestHighlight} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              {rest.map((post, i) => (
                <PostCard key={post.id} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

const LearnSection = () => {
  const blog = useContent("blog");
  return (
    <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white mb-6">
            <RichText text={blog.learnTitle} hl="text-[#62E4F5]" />
          </h2>
          {blog.learnParagraphs.map((text, i) => (
            <p key={i} className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mb-5">
              {text}
            </p>
          ))}
          <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mb-5">
            <RichText text={blog.learnFooter} hl="text-[#62E4F5] underline underline-offset-4" />
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
            {blog.topicTags.map((tag) => (
              <span key={tag} className="text-[#62E4F5] underline underline-offset-4">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full lg:col-span-6"
        >
          <div className="today-float">
            <Image
              src={blog.learnImage}
              alt="How to use ExpenseAll"
              width={580}
              height={506}
              className="w-full h-auto"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const BlogCtaSection = () => {
  const blog = useContent("blog");
  return (
    <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
      <div className={`${PANEL} max-w-6xl mx-auto p-8 md:p-12 text-center flex flex-col items-center`}>
        <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
          <RichText text={blog.ctaTitle} hl={GRADIENT_TEXT} />
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4 mb-8 max-w-3xl">
          {blog.ctaText}
        </p>
        <StoreButtons center />
      </div>
    </section>
  );
};

// ---------- Page ----------

const BlogPage = ({ posts }: { posts: BlogPostSummary[] }) => {
  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-hidden">
      <RevealOnScroll />
      <BlogHero />
      <GuidesSection posts={posts} />
      <LearnSection />
      <BlogCtaSection />
    </div>
  );
};

export default BlogPage;
