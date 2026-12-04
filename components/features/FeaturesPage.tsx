"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { FeatureGridItem, FeatureStep } from "@/config/features";
import FeatureFAQ from "@/components/features/FeatureFAQ";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import { useContent } from "@/components/ContentProvider";
import RichText from "@/components/RichText";

const usePageContent = () => {
  const HERO_DATA = useContent("hero");
  const page = useContent("features");
  return { HERO_DATA, ...page };
};

// ---------- Shared helpers ----------

const GRADIENT_TEXT =
  "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold";

const SectionHeading = ({
  before,
  highlight,
  after,
  subtitle,
}: {
  before: string;
  highlight: string;
  after?: string;
  subtitle?: string;
}) => (
  <div className="text-center max-w-4xl mx-auto mb-10 md:mb-14">
    <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
      {before}{" "}
      <span className={GRADIENT_TEXT}>{highlight}</span>
      {after ? ` ${after}` : ""}
    </h2>
    {subtitle && (
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4">
        {subtitle}
      </p>
    )}
  </div>
);

const PANEL =
  "rounded-2xl border border-white/10 bg-[#0E2A5E]/35 backdrop-blur-sm";

// ---------- Hero ----------

const FeaturesHero = () => {
  const { HERO_DATA, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full mt-18 lg:mt-4 text-whitepx-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-6 sm:pb-8">
    <div className="absolute right-[-10%] md:right-[-6%] top-[12%] md:top-[18%] w-[280px] sm:w-[420px] md:w-[500px] lg:w-[600px] h-[280px] sm:h-[420px] md:h-[500px] lg:h-[600px] bg-blue-900/15 rounded-full blur-[90px] sm:blur-[120px] md:blur-[140px] pointer-events-none z-0" />

    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-6 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
        <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
          <span className="block">
            <RichText text={t.heroTitleLine1} hl="text-cyan-400 font-bold" />
          </span>
          <span className="block"><RichText text={t.heroTitleLine2} hl="text-cyan-400 font-bold" /></span>
        </h1>

        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-8">
          {t.heroText}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
          <a
            href={HERO_DATA.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-[#6C63FF] hover:bg-[#5B54E8] text-white text-sm font-medium font-lato shadow-lg shadow-[#6C63FF]/20 transition-all duration-300 hover:scale-[1.03]"
          >
            <span>{t.heroPrimaryButton}</span>
          </a>
          <a
            href="#features-grid"
            className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 text-white text-sm font-medium font-lato transition-all duration-300"
          >
            <span>{t.heroSecondaryButton}</span>
          </a>
        </div>
      </div>

      {/* Same mockup as the home hero */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full h-[380px] sm:h-[460px] md:h-[420px] lg:h-[500px] xl:h-[600px] z-10 md:col-span-1 lg:col-span-5 xl:col-span-6 transition-transform duration-500 hover:scale-[1.02]"
      >
        <div
          className="absolute w-[260px] h-[260px] md:w-[320px] md:h-[320px] lg:w-[460px] lg:h-[460px] rounded-full blur-[110px] opacity-30 pointer-events-none top-10 right-0"
          style={{ background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)" }}
        />
        <div className="today-float absolute inset-0">
          <Image
            src={HERO_DATA.heroImage}
            alt="ExpenseAll app screens"
            fill
            priority
            className="object-contain object-center lg:object-right-top"
            sizes="(max-width: 768px) 90vw, (max-width: 1024px) 45vw, 600px"
          />
        </div>
      </motion.div>
    </div>
  </section>
  );
};

// ---------- Feature grid ----------

const FeatureCard = ({
  item,
  highlighted = false,
}: {
  item: FeatureGridItem;
  highlighted?: boolean;
}) => {
  const Icon = item.icon;
  return (
    <div
      className={`flex flex-col gap-3 w-full h-full rounded-xl border border-white/10 p-5 transition-all duration-300 hover:border-cyan-400/40 ${
        highlighted
          ? "bg-gradient-to-b from-[#2A3F8F]/70 to-[#0E2A5E]/40"
          : "bg-[#0E2A5E]/35"
      }`}
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4FD1FF]/10 border border-[#4FD1FF]/25 text-[#4FD1FF]">
        {item.iconSrc ? (
          <Image src={item.iconSrc} alt="" width={18} height={18} />
        ) : Icon ? (
          <Icon size={18} />
        ) : null}
      </div>
      <h3 className="font-manrope text-base font-semibold text-white">
        {item.title}
      </h3>
      <p className="font-lato text-slate-300 text-[13px] leading-relaxed">
        {item.description}
      </p>
      <a
        href={item.anchor}
        className="mt-auto pt-2 inline-flex items-center font-lato text-xs font-medium text-[#62E4F5] hover:text-white transition-colors"
      >
        <span>{item.linkLabel}</span>
      </a>
    </div>
  );
};

const FeatureGridSection = () => {
  const { FEATURE_GRID, PAGE_TEXT: t } = usePageContent();
  const topRow = FEATURE_GRID.slice(0, 3);
  const bottomRow = FEATURE_GRID.slice(3);

  return (
    <section
      id="features-grid"
      className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-6 md:pt-8 pb-8 md:pb-10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          before={t.gridTitleBefore}
          highlight={t.gridTitleHighlight}
          subtitle={t.gridSubtitle}
        />

        {/* Desktop: rows are flex; first card is the wide highlight and any hovered card grows to the same width (see .feature-cell in globals.css) */}
        <div className="feature-row grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
          {topRow.map((item, i) => (
            <div
              key={i}
              className={`feature-cell flex ${i === 0 ? "feature-cell--wide md:col-span-2 lg:col-span-1" : ""}`}
            >
              <FeatureCard item={item} highlighted={i === 0} />
            </div>
          ))}
        </div>

        <div className="feature-row grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {bottomRow.map((item, i) => (
            <div key={i} className="feature-cell flex">
              <FeatureCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Record expenses ----------

const RecordExpensesSection = () => {
  const { RECORD_OPTIONS, PAGE_TEXT: t } = usePageContent();
  return (
  <section
    id="record-expenses"
    className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-6 md:pt-8 pb-8 md:pb-10 scroll-mt-24"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-6 flex flex-col">
        <h2 className="font-manrope text-3xl sm:text-4xl md:text-[42px] font-normal tracking-tight leading-[1.15] text-white mb-4">
          <RichText text={t.recordTitle} hl="text-[#62E4F5]" />
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed mb-8 max-w-xl">
          {t.recordIntro}
        </p>

        <div className="flex flex-col">
          {RECORD_OPTIONS.map((opt, i) => (
            <div key={i} className="py-5 first:pt-0 border-b border-white/10 last:border-b-0">
              <h3 className="font-manrope text-base sm:text-lg font-semibold text-white mb-1.5">
                {opt.title}
              </h3>
              <p className="font-lato text-slate-300 text-sm leading-relaxed">
                {opt.description}
              </p>
            </div>
          ))}
        </div>

        <p className="font-lato text-slate-300 text-sm leading-relaxed mt-6 max-w-xl">
          {t.recordFooter}
        </p>
      </div>

      <div data-reveal="right" className="lg:col-span-6 flex justify-center">
        <div className="relative w-full max-w-[520px] h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px]">
          <div
            className="absolute inset-0 m-auto w-[80%] h-[80%] rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)" }}
          />
          <Image
            src={t.recordImage}
            alt="Add, scan and voice expense screens"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 90vw, 520px"
          />
        </div>
      </div>
    </div>
  </section>
  );
};

// ---------- Daily expenses ----------

const DailyExpensesSection = () => {
  const { DAILY_OPTIONS, PAGE_TEXT: t } = usePageContent();
  return (
  <section
    id="daily-expenses"
    className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-6 md:pt-8 pb-8 md:pb-10 scroll-mt-24"
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
      <div data-reveal="right" className="order-2 lg:order-1 lg:col-span-6 flex justify-center">
        <div className="relative w-full max-w-[520px] h-[380px] sm:h-[460px] md:h-[520px] lg:h-[560px]">
          <div
            className="absolute inset-0 m-auto w-[80%] h-[80%] rounded-full blur-[110px] opacity-25 pointer-events-none"
            style={{ background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)" }}
          />
          <Image
            src={t.dailyImage}
            alt="ExpenseAll daily expense and transaction screens"
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 90vw, 520px"
          />
        </div>
      </div>

      <div data-reveal="right" className="order-1 lg:order-2 lg:col-span-6 flex flex-col">
        <h2 className="font-manrope text-3xl sm:text-4xl md:text-[42px] font-normal tracking-tight leading-[1.15] text-white mb-4">
          <RichText text={t.dailyTitle} hl="text-[#62E4F5]" />
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed mb-8 max-w-xl">
          {t.dailyIntro}
        </p>

        <div className="flex flex-col">
          {DAILY_OPTIONS.map((opt, i) => (
            <div key={i} className="py-5 first:pt-0 border-b border-white/10 last:border-b-0">
              <h3 className="font-manrope text-base sm:text-lg font-semibold text-white mb-1.5">
                {opt.title}
              </h3>
              <p className="font-lato text-slate-300 text-sm leading-relaxed">
                {opt.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
  );
};

// ---------- Income / budget / offline ----------

const StepsPanel = ({
  id,
  icon,
  title,
  intro,
  steps,
  stepIds,
}: {
  id: string;
  icon: React.ReactNode;
  title: string;
  intro: string;
  steps: readonly FeatureStep[];
  stepIds?: Record<number, string>;
}) => (
  <div id={id} className="rounded-2xl bg-white/10 p-6 sm:p-8 lg:p-10 flex flex-col gap-6 scroll-mt-24">
    <div className="flex flex-col items-start gap-5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4FD1FF]/10 border border-[#4FD1FF]/25 text-[#4FD1FF]">
        {icon}
      </div>
      <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-normal tracking-tight leading-tight text-white">
        <RichText text={title} hl="text-[#62E4F5]" />
      </h2>
    </div>
    <p className="font-lato text-slate-200 text-sm sm:text-[15px] leading-relaxed">
      {intro}
    </p>
    <div className="flex flex-col">
      {steps.map((step, i) => (
        <div
          key={i}
          id={stepIds?.[i]}
          className="py-5 first:pt-0 border-b border-white/10 last:border-b-0 scroll-mt-24"
        >
          <h3 className="font-manrope text-base sm:text-lg font-semibold text-white mb-1.5">
            {i + 1}- {step.title}
          </h3>
          <p className="font-lato text-slate-300 text-sm leading-relaxed">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  </div>
);

const IncomeOfflineSection = () => {
  const { INCOME_BUDGET_STEPS, OFFLINE_STEPS, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-4 md:pt-6 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <StepsPanel
        id="income"
        icon={<Image src={t.panelIcon} alt="" width={22} height={22} />}
        title={t.incomeTitle}
        intro={t.incomeIntro}
        steps={INCOME_BUDGET_STEPS}
        stepIds={{ 1: "budget" }}
      />
      <StepsPanel
        id="offline"
        icon={<Image src={t.panelIcon} alt="" width={22} height={22} />}
        title={t.offlineTitle}
        intro={t.offlineIntro}
        steps={OFFLINE_STEPS}
      />
    </div>
  </section>
  );
};

// ---------- Understand spending ----------

const UnderstandSpendingSection = () => {
  const { SPENDING_CARDS, PAGE_TEXT: t } = usePageContent();
  return (
  <section
    id="understand-spending"
    className="relative w-full bg-[#0A1D3B] text-white px-4 sm:px-6 md:px-12 lg:px-24 py-14 md:py-20 scroll-mt-24"
  >
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.spendingTitleBefore}
        highlight={t.spendingTitleHighlight}
        subtitle={t.spendingSubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {SPENDING_CARDS.map((card, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)] p-6 sm:p-7 md:p-8 flex flex-col gap-4"
          >
            <h3 className="font-manrope text-base sm:text-lg lg:text-xl font-semibold text-white leading-snug md:whitespace-nowrap">
              {card.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      <p className="font-lato text-center text-[#FFFFFFE5] text-sm md:text-base leading-relaxed mt-10 mx-auto md:whitespace-nowrap">
        {t.spendingFooter}
      </p>
    </div>
  </section>
  );
};

// ---------- How features work together ----------

const HowItWorksSection = () => {
  const { HOW_IT_WORKS_STEPS, PAGE_TEXT: t } = usePageContent();
  return (
  <section
    id="how-it-works"
    className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-10 pb-6 md:pb-8 scroll-mt-24"
  >
    <div className="max-w-7xl mx-auto">
      <div className="mb-10 md:mb-12">
        <h2 className="font-manrope text-3xl sm:text-4xl md:text-[42px] font-normal tracking-tight leading-[1.15]">
          <RichText text={t.howTitle} hl={GRADIENT_TEXT} />
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed mt-4 md:whitespace-nowrap">
          {t.howSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-14 md:mb-16">
        {HOW_IT_WORKS_STEPS.map((step, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)] p-6 sm:p-7 md:p-8 flex flex-col gap-4"
          >
            <h3 className="font-manrope text-base sm:text-lg lg:text-xl font-semibold text-white leading-snug md:whitespace-nowrap">
              {step.step}: {step.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-10 lg:gap-8 items-center">
        {/* Budget summary graph */}
        <div data-reveal="graph" className="relative w-full max-w-[460px] mx-auto lg:mx-0 aspect-[16/10]">
          <Image
            src={t.graphImage}
            alt="ExpenseAll monthly budget graph"
            fill
            priority
            className="object-contain today-float"
            sizes="(max-width: 1024px) 90vw, 448px"
          />
        </div>

        <div>
          <h3 className="font-manrope text-2xl sm:text-3xl font-medium tracking-tight text-white mb-4">
            <RichText text={t.whyTitle} hl="text-[#62E4F5] font-bold" />
          </h3>
          <div className="flex flex-col gap-4 font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
            {t.whyParagraphs.map((text, i) => (
              <p key={i} className={i === t.whyParagraphs.length - 1 ? "text-white" : undefined}>
                <RichText text={text} />
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

// ---------- FAQ + CTA ----------

const FaqSection = () => {
  const { HERO_DATA, PAGE_TEXT: t } = usePageContent();
  return (
  <section
    id="faqs"
    className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-10 pb-14 md:pb-20 scroll-mt-24"
  >
    <div className="max-w-6xl mx-auto">
      <SectionHeading before={t.faqTitleBefore} highlight={t.faqTitleHighlight} />
      <FeatureFAQ />

      <div className={`${PANEL} mt-14 md:mt-20 px-6 py-10 sm:px-10 sm:py-12 text-center`}>
        <h2 className="font-manrope text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight text-white mb-4">
          <RichText text={t.ctaTitle} hl={GRADIENT_TEXT} />
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed max-w-2xl mx-auto mb-8">
          {t.ctaText}
        </p>

        <div className="flex flex-row flex-wrap items-center justify-center gap-4">
          <a
            href={HERO_DATA.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-[160px] h-[48px] px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
          >
            <Image src={HERO_DATA.playStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
              <span className="text-[16px] font-medium text-white mt-[2px]">Google Play</span>
            </span>
          </a>
          <a
            href={HERO_DATA.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-[160px] h-[48px] px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
          >
            <Image src={HERO_DATA.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] tracking-wider text-white">Download on the</span>
              <span className="text-[16px] font-medium text-white mt-[2px]">App Store</span>
            </span>
          </a>
        </div>

      </div>
    </div>
  </section>
  );
};

// ---------- Page ----------

const FeaturesPage = () => {
  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-hidden">
      <RevealOnScroll />
      <FeaturesHero />
      <FeatureGridSection />
      <RecordExpensesSection />
      <DailyExpensesSection />
      <IncomeOfflineSection />
      <UnderstandSpendingSection />
      <HowItWorksSection />
      <FaqSection />
    </div>
  );
};

export default FeaturesPage;
