"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import FeatureFAQ from "@/components/features/FeatureFAQ";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import { useContent } from "@/components/ContentProvider";
import RichText from "@/components/RichText";

const usePageContent = () => {
  const HERO_DATA = useContent("hero");
  const page = useContent("download");
  return { HERO_DATA, ...page };
};

const GRADIENT_TEXT =
  "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold";

const PANEL =
  "rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)]";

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
      {before} <span className={GRADIENT_TEXT}>{highlight}</span>
      {after ? ` ${after}` : ""}
    </h2>
    {subtitle && (
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4">
        {subtitle}
      </p>
    )}
  </div>
);

const STORE_BUTTON =
  "flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]";

// ---------- Sections ----------

const DownloadHero = () => {
  const { HERO_DATA, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full mt-18 lg:mt-4 text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-8 sm:pb-10">
    <div className="absolute right-[-10%] md:right-[-6%] top-[12%] md:top-[18%] w-[280px] sm:w-[420px] md:w-[500px] lg:w-[600px] h-[280px] sm:h-[420px] md:h-[500px] lg:h-[600px] bg-blue-900/15 rounded-full blur-[90px] sm:blur-[120px] md:blur-[140px] pointer-events-none z-0" />

    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
        <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
          {t.heroTitleBefore} <span className="block text-cyan-400 font-bold">{t.heroTitleHighlight}</span>
          <span className="block">{t.heroTitleLine2}</span>
        </h1>

        {t.heroParagraphs.map((text, i) => (
          <p
            key={i}
            className={`font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl ${i === t.heroParagraphs.length - 1 ? "mb-6" : "mb-4"}`}
          >
            <RichText text={text} />
          </p>
        ))}
        <p className="font-lato text-white font-semibold text-sm sm:text-base mb-8">
          {t.heroCallout}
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
            src={t.heroImage}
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

const DeviceSection = () => {
  const { HERO_DATA, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.deviceTitleBefore}
        highlight={t.deviceTitleHighlight}
        after={t.deviceTitleAfter}
        subtitle={t.deviceSubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <a
          href={HERO_DATA.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${PANEL} p-8 md:p-10 flex flex-col gap-4 transition-colors hover:border-cyan-400/40`}
        >
          <Image src={HERO_DATA.playStoreBadge} alt="" width={36} height={36} className="object-contain" />
          <h3 className="font-manrope text-lg font-semibold text-white">{t.androidTitle}</h3>
          <p className="font-lato text-slate-300 text-sm leading-relaxed">
            {t.androidText}
          </p>
          <span className="font-lato text-[#62E4F5] text-sm font-medium">{t.androidLink}</span>
        </a>

        <a
          href={HERO_DATA.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${PANEL} p-8 md:p-10 flex flex-col gap-4 transition-colors hover:border-cyan-400/40`}
        >
          <Image src={HERO_DATA.appStoreBadge} alt="" width={36} height={36} className="object-contain" />
          <h3 className="font-manrope text-lg font-semibold text-white">{t.iphoneTitle}</h3>
          <p className="font-lato text-slate-300 text-sm leading-relaxed">
            {t.iphoneText}
          </p>
          <span className="font-lato text-[#62E4F5] text-sm font-medium">{t.iphoneLink}</span>
        </a>
      </div>
    </div>
  </section>
  );
};

const WhyChooseSection = () => {
  const { WHY_CHOOSE, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.whyTitleBefore}
        highlight={t.whyTitleHighlight}
        subtitle={t.whySubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {WHY_CHOOSE.map((item, i) => (
          <div key={i} className={`${PANEL} p-6 md:p-7`}>
            <h3 className="font-manrope text-base md:text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};

const ExploreFeaturesSection = () => {
  const { EXPLORE_FEATURES, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.exploreTitleBefore}
        highlight={t.exploreTitleHighlight}
        after={t.exploreTitleAfter}
        subtitle={t.exploreSubtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {EXPLORE_FEATURES.map((item, i) => (
          <div key={i} className={`${PANEL} p-6 md:p-7`}>
            <h3 className="font-manrope text-base md:text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};

const InstallSection = () => {
  const { INSTALL_STEPS, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.installTitleBefore}
        highlight={t.installTitleHighlight}
        after={t.installTitleAfter}
        subtitle={t.installSubtitle}
      />

      <ol className="max-w-2xl mx-auto flex flex-col">
        {INSTALL_STEPS.map((step, index) => (
          <li
            key={index}
            className="flex items-start gap-4 py-5 border-b border-white/10 last:border-b-0"
          >
            <span className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full bg-[#4B4FA8]/60 text-white font-semibold text-xs">
              {index + 1}
            </span>
            <div>
              <h3 className="font-manrope text-base md:text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="font-lato text-slate-300 text-sm leading-relaxed mt-1">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
  );
};

const ActionSection = () => {
  const { ACTION_SCREENS, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before={t.actionTitleBefore}
        highlight={t.actionTitleHighlight}
        after={t.actionTitleAfter}
        subtitle={t.actionSubtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {ACTION_SCREENS.map((screen, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="p-5 md:p-6 flex flex-col items-center"
          >
            <div className="relative w-full h-[400px] sm:h-[440px] lg:h-[460px]">
              <Image
                src={screen.src}
                alt={screen.title}
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
  );
};

const FaqSection = () => {
  const { DOWNLOAD_FAQS, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading before={t.faqTitleBefore} highlight={t.faqTitleHighlight} />
      <FeatureFAQ items={DOWNLOAD_FAQS} />
    </div>
  </section>
  );
};

const FinalCta = () => {
  const { HERO_DATA, PAGE_TEXT: t } = usePageContent();
  return (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className={`${PANEL} max-w-4xl mx-auto p-8 md:p-12 text-center flex flex-col items-center`}>
      <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
        <RichText text={t.ctaTitle} hl={GRADIENT_TEXT} />
      </h2>
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4 max-w-2xl">
        {t.ctaText}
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
};

// ---------- Page ----------

const DownloadPage = () => {
  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-hidden">
      <RevealOnScroll />
      <DownloadHero />
      <DeviceSection />
      <WhyChooseSection />
      <ExploreFeaturesSection />
      <InstallSection />
      <ActionSection />
      <FaqSection />
      <FinalCta />
    </div>
  );
};

export default DownloadPage;
