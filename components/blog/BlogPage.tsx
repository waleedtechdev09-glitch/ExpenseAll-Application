"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_DATA } from "@/config/hero";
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

// ---------- Content ----------

const GUIDES = [
  {
    title: "How to Track Daily Expenses",
    description:
      "Learn how to record everyday spending, organise expense categories and understand where your money goes.",
    image: "/assets/track-expense.svg",
    background: "linear-gradient(135deg,#1E4FA8 0%,#0B2A5C 100%)",
  },
  {
    title: "How to Create a Monthly Budget",
    description:
      "Understand your income, plan your expenses and set a budget that fits your monthly needs.",
    image: "/assets/monthly-budget.svg",
    background: "linear-gradient(135deg,#4B3FA0 0%,#1B1F5E 100%)",
  },
  {
    title: "How to Create a Monthly Budget",
    description:
      "Understand your income, plan your expenses and set a budget that fits your monthly needs.",
    image: "/assets/monthly-budget-2.svg",
    background: "linear-gradient(135deg,#1C6FA0 0%,#0B2A5C 100%)",
  },
];

const TOPIC_TAGS = [
  "Receipt scanning and voice entry",
  "Budget tracking",
  "Offline tracking",
];

// ---------- Sections ----------

const BlogHero = () => (
  <section className="relative w-full mt-18 lg:mt-4 text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-8 sm:pb-10">
    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
        <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
          Money Management Tips <span className="block">and Guides for </span>
          <span className="block text-cyan-400 font-bold">Everyday Life</span>
        </h1>

        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-4">
          Learn simple ways to track your expenses, plan your budget and save
          money. Explore helpful guides and articles that make everyday money
          management easier for students, individuals and families.
        </p>
        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-8">
          Whether you want to understand your spending habits, manage monthly
          expenses or build better saving habits, you will find practical advice
          and easy steps to help you manage your money.
        </p>

        <div className="flex flex-row flex-wrap items-center gap-3">
          <a
            href={HERO_DATA.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={STORE_BUTTON}
          >
            <Image src={HERO_DATA.playStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
              <span className="text-[16px] font-medium text-white mt-0.5">Google Play</span>
            </span>
          </a>
          <a
            href={HERO_DATA.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={STORE_BUTTON}
          >
            <Image src={HERO_DATA.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] tracking-wider text-white">Download on the</span>
              <span className="text-[16px] font-medium text-white mt-0.5">App Store</span>
            </span>
          </a>
        </div>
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
          style={{
            background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)",
          }}
        />
        <div className="today-float absolute inset-0 z-10">
          <Image
            src="/assets/solution-mockup.svg"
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

const GuidesSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        align="left"
        before="Featured Money Management"
        highlight="Guides"
        subtitle="Start with our featured guides to learn how to manage your income, track expenses and plan your budget. Each guide explains a useful topic with simple steps and practical examples."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {GUIDES.map((guide, index) => (
          <motion.div
            key={`${guide.title}-${index}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            whileHover={{ y: -6 }}
            className={`${PANEL} overflow-hidden flex flex-col`}
          >
            <div
              className="relative overflow-hidden"
              style={{ height: 208, background: guide.background }}
            >
              {/* Phone sits large and is cropped by the header's bottom edge */}
              <div
                className="absolute left-1/2 -translate-x-1/2 h-[460px]"
                style={{ top: 48, width: 240 }}
              >
                <div
                  className="today-float relative w-full h-full"
                  style={{ animationDelay: `${index * 0.6}s` }}
                >
                  <Image
                    src={guide.image}
                    alt=""
                    fill
                    className="object-contain object-top"
                    sizes="170px"
                  />
                </div>
              </div>
            </div>
            <div className="px-5 py-4 md:px-6 md:py-4 flex flex-col gap-1.5">
              <h3 className="font-manrope text-base md:text-lg font-semibold text-white">
                {guide.title}
              </h3>
              <p className="font-lato text-slate-300 text-sm leading-relaxed">
                {guide.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const LearnSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div className="lg:col-span-6 flex flex-col items-start text-left">
        <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white mb-6">
          Learn How to Use <span className="text-[#62E4F5]">ExpenseAll</span>
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mb-5">
          ExpenseAll combines expense tracking and budget management into a
          single app. Explore our tutorials to understand how its features can
          help you manage everyday financial activities.
        </p>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mb-5">
          Learn how to record expenses using voice entry, scan receipts with AI
          and review your spending. You can also explore budget tracking and
          offline expense management.
        </p>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mb-5">
          Visit <span className="text-[#62E4F5] underline underline-offset-4">ExpenseAll</span> to
          discover the tools available for managing your money.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
          {TOPIC_TAGS.map((tag) => (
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
            src="/assets/expenseall-use.svg"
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

const BlogCtaSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className={`${PANEL} max-w-6xl mx-auto p-8 md:p-12 text-center flex flex-col items-center`}>
      <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
        Manage Your Expenses with <span className={GRADIENT_TEXT}>ExpenseAll</span>
      </h2>
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4 max-w-3xl">
        Keeping track of your money starts with understanding what you earn and
        what you spend. ExpenseAll helps you organise income, record expenses,
        manage budgets and review your financial activity in one place. You can
        add expenses using your voice, scan receipts with AI and manage your
        expenses even when you are offline. Explore ExpenseAll and find a
        simpler way to stay on top of your everyday expenses.
      </p>
      <div className="flex flex-row flex-wrap items-center justify-center gap-3 mt-8">
        <a
          href={HERO_DATA.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={STORE_BUTTON}
        >
          <Image src={HERO_DATA.playStoreBadge} alt="" width={24} height={24} className="object-contain" />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
            <span className="text-[16px] font-medium text-white mt-0.5">Google Play</span>
          </span>
        </a>
        <a
          href={HERO_DATA.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={STORE_BUTTON}
        >
          <Image src={HERO_DATA.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
          <span className="flex flex-col items-start leading-none">
            <span className="text-[8px] tracking-wider text-white">Download on the</span>
            <span className="text-[16px] font-medium text-white mt-0.5">App Store</span>
          </span>
        </a>
      </div>
    </div>
  </section>
);

// ---------- Page ----------

const BlogPage = () => {
  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-hidden">
      <RevealOnScroll />
      <BlogHero />
      <GuidesSection />
      <LearnSection />
      <BlogCtaSection />
    </div>
  );
};

export default BlogPage;
