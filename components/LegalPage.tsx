"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { LegalPageContent } from "@/config/legal";

// Extra gap below the hero once the sidebar locks in place.
const EXTRA_GAP_AFTER_HERO = 24;

const BODY = "text-gray-300 text-sm sm:text-lg leading-7 sm:leading-8 mb-3";
const LIST = "list-disc ml-4 sm:ml-6 mt-3 sm:mt-4 mb-3 space-y-1.5 sm:space-y-2 text-gray-300 text-sm sm:text-base";

/** Markdown styled to match the original hand-written legal pages. */
const LegalMarkdown = ({ children }: { children: string }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      p: (p) => <p className={BODY} {...p} />,
      h1: (p) => <h3 className="text-xl sm:text-2xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4" {...p} />,
      h2: (p) => <h3 className="text-xl sm:text-2xl font-semibold mt-6 sm:mt-8 mb-3 sm:mb-4" {...p} />,
      h3: (p) => <h3 className="text-cyan-400 text-xl font-medium font-lato mt-8 first:mt-0 mb-2" {...p} />,
      h4: (p) => <h4 className="text-cyan-400 text-lg font-medium font-lato mt-6 mb-2" {...p} />,
      ul: (p) => <ul className={LIST} {...p} />,
      ol: (p) => <ol className={LIST.replace("list-disc", "list-decimal")} {...p} />,
      blockquote: (p) => (
        <blockquote className="text-[#92E3FF] text-sm font-normal font-lato [&_p]:text-[#92E3FF] [&_p]:text-sm [&_p]:leading-6" {...p} />
      ),
      a: (p) => (
        <a
          className="text-cyan-300 underline-offset-2 hover:text-cyan-300 transition"
          target={p.href?.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          {...p}
        />
      ),
      strong: (p) => <strong className="text-white font-semibold" {...p} />,
    }}
  >
    {children}
  </ReactMarkdown>
);

export default function LegalPage({ page }: { page: LegalPageContent }) {
  const sections = page.sections;
  const [active, setActive] = useState(sections[0]?.id ?? "");
  const [stickyTop, setStickyTop] = useState(96);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measureHero = () => {
      if (heroRef.current) {
        setStickyTop(heroRef.current.offsetHeight + EXTRA_GAP_AFTER_HERO);
      }
    };
    measureHero();
    const timeoutId = setTimeout(measureHero, 100);
    window.addEventListener("resize", measureHero);
    return () => {
      window.removeEventListener("resize", measureHero);
      clearTimeout(timeoutId);
    };
  }, []);

  const gotoSection = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sectionId = (s: { id: string }, i: number) => s.id || `section-${i + 1}`;

  return (
    <section className="bg-[#071B3B] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 py-8 sm:py-16">
        {/* Hero: heading + description + date. Sidebar unlocks right after this. */}
        <div ref={heroRef}>
          <h1 className="text-3xl sm:text-4xl mt-20 sm:mt-14 md:text-[54px] font-medium font-manrope">
            {page.title}
          </h1>
          <p className="mt-4 sm:mt-6 text-gray-300 text-sm sm:text-base max-w-5xl leading-7 sm:leading-8 font-lato">
            {page.intro}
          </p>
          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-[rgba(144,165,202,1)]">
            {page.effectiveDate}
          </p>
        </div>

        {/* Sidebar hidden on mobile/tablet, visible on desktop */}
        <div className="relative grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 sm:gap-10 mt-8 sm:mt-12">
          <aside className="hidden lg:block">
            <div className="sticky space-y-2" style={{ top: stickyTop }}>
              {sections.map((item, i) => (
                <button
                  key={i}
                  onClick={() => gotoSection(sectionId(item, i))}
                  className={`w-full text-left px-4 py-3 rounded-lg transition
                  ${
                    active === sectionId(item, i)
                      ? "bg-white/10 border-l-4 border-white text-white"
                      : "text-gray-400 hover:bg-white/5"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-1">
            {sections.map((section, i) => (
              <section
                key={i}
                id={sectionId(section, i)}
                className={`scroll-mt-24 sm:scroll-mt-28 pb-6 sm:pb-10 ${
                  i < sections.length - 1 ? "border-b border-white/10 mb-6 sm:mb-10" : ""
                }`}
              >
                <h2 className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6">{section.title}</h2>
                <LegalMarkdown>{section.content}</LegalMarkdown>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
