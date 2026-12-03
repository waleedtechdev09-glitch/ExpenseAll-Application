"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_DATA } from "@/config/hero";
import FeatureFAQ from "@/components/features/FeatureFAQ";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import type { FeatureFAQItem } from "@/config/features";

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

// ---------- Content ----------

const WHY_CHOOSE = [
  {
    title: "Track Daily Expenses",
    description:
      "Record everyday purchases and keep your transactions organised. Check your spending history and understand where your money goes.",
  },
  {
    title: "Manage Income and Spending",
    description:
      "Keep track of the money you receive and spend. Review your financial activity and keep a clear record of income and expenses.",
  },
  {
    title: "Plan Your Monthly Budget",
    description:
      "Create weekly and monthly budgets to organise your spending. Monitor your expenses and check how much of your budget you have used.",
  },
  {
    title: "Understand Your Spending Habits",
    description:
      "Review your transactions and spending activity to see which categories take most of your money. Use this information to make better spending decisions.",
  },
];

const EXPLORE_FEATURES = [
  {
    title: "Scan Receipts with AI",
    description:
      "Take a photo of your receipt and let ExpenseAll extract available details such as the merchant, amount, date and category. Review the information before saving your expense.",
  },
  {
    title: "Manage Income and Spending",
    description:
      "Do not want to type every purchase? Speak your expense, review the recorded details and save the transaction. Voice entry makes recording everyday spending easier.",
  },
  {
    title: "Plan Your Monthly Budget",
    description:
      "Continue managing your expenses without an active internet connection. ExpenseAll uses an offline-first approach and can synchronize your data when you are connected again.",
  },
  {
    title: "Understand Your Spending Habits",
    description:
      "Keep regular bills and upcoming payments organized. Track important payment details and make it easier to remember your financial responsibilities.",
  },
];

const INSTALL_STEPS = [
  {
    title: "Choose Your Device",
    description: "Select Android or iPhone.",
  },
  {
    title: "Open the App Store",
    description:
      "Visit Google Play or the Apple App Store using the download buttons on this page.",
  },
  {
    title: "Install ExpenseAll",
    description: "Tap Install or Get and wait for the app to finish downloading.",
  },
  {
    title: "Open the App",
    description:
      "Launch ExpenseAll and follow the available setup instructions.",
  },
  {
    title: "Start Tracking",
    description:
      "Add your income and expenses and begin organising your budget.",
  },
];

export const DOWNLOAD_FAQS: FeatureFAQItem[] = [
  {
    question: "Is ExpenseAll free to download?",
    answer:
      "ExpenseAll is available to download through Google Play and the Apple App Store. Some features or services may include in-app purchases. Check the relevant store listing for current details.",
  },
  {
    question: "Is ExpenseAll available for Android and iPhone?",
    answer:
      "Yes. You can download ExpenseAll on supported Android devices through Google Play and on iPhone through the Apple App Store.",
  },
  {
    question: "How do I install ExpenseAll?",
    answer:
      "Open the official Google Play or Apple App Store listing, select Install or Get and follow the instructions on your device.",
  },
  {
    question: "Can I track expenses without an internet connection?",
    answer:
      "Yes. ExpenseAll supports offline expense management. Your data can synchronize when an internet connection becomes available.",
  },
  {
    question: "Can I scan receipts using ExpenseAll?",
    answer:
      "Yes. Take a photo of your receipt and ExpenseAll can extract available details such as the merchant, amount, date and category. Review the information before saving it.",
  },
  {
    question: "Can I record expenses using my voice?",
    answer:
      "Yes. You can speak your expense details, review the recorded information and save the transaction.",
  },
  {
    question: "Can I manage my monthly budget with ExpenseAll?",
    answer:
      "Yes. ExpenseAll supports weekly and monthly budgets so you can organize spending and monitor your expenses.",
  },
];

// ---------- Sections ----------

const DownloadHero = () => (
  <section className="relative w-full mt-18 lg:mt-4 text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-8 sm:pb-10">
    <div className="absolute right-[-10%] md:right-[-6%] top-[12%] md:top-[18%] w-[280px] sm:w-[420px] md:w-[500px] lg:w-[600px] h-[280px] sm:h-[420px] md:h-[500px] lg:h-[600px] bg-blue-900/15 rounded-full blur-[90px] sm:blur-[120px] md:blur-[140px] pointer-events-none z-0" />

    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
        <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
          Download <span className="block text-cyan-400 font-bold">ExpenseAll</span>
          <span className="block">Expense Tracker App</span>
        </h1>

        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-4">
          Keep your daily expenses organised with ExpenseAll. Track spending,
          manage income, scan receipts with AI and plan your budget in one
          simple app.
        </p>
        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-6">
          Whether you want to manage personal expenses, keep track of household
          spending or understand your monthly budget, ExpenseAll gives you
          useful tools to manage your money.
        </p>
        <p className="font-lato text-white font-semibold text-sm sm:text-base mb-8">
          Download ExpenseAll on Android or iPhone and start tracking your
          expenses today.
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

const DeviceSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before="Download"
        highlight="ExpenseAll"
        after="for Your Device"
        subtitle="Choose your device and download ExpenseAll from its official app store. Install the app and start organising your everyday financial activity."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <a
          href={HERO_DATA.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${PANEL} p-8 md:p-10 flex flex-col gap-4 transition-colors hover:border-cyan-400/40`}
        >
          <Image src={HERO_DATA.playStoreBadge} alt="" width={36} height={36} className="object-contain" />
          <h3 className="font-manrope text-lg font-semibold text-white">ExpenseAll for Android</h3>
          <p className="font-lato text-slate-300 text-sm leading-relaxed">
            Use ExpenseAll on your Android phone to record daily expenses, manage
            income and follow your budget. Download the app directly from Google
            Play and start tracking your spending.
          </p>
          <span className="font-lato text-[#62E4F5] text-sm font-medium">Get ExpenseAll on Google Play ↗</span>
        </a>

        <a
          href={HERO_DATA.appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${PANEL} p-8 md:p-10 flex flex-col gap-4 transition-colors hover:border-cyan-400/40`}
        >
          <Image src={HERO_DATA.appStoreBadge} alt="" width={36} height={36} className="object-contain" />
          <h3 className="font-manrope text-lg font-semibold text-white">ExpenseAll for iPhone</h3>
          <p className="font-lato text-slate-300 text-sm leading-relaxed">
            Manage your daily spending with ExpenseAll on your iPhone. Record
            expenses, scan receipts and keep your budget organised with easy-to-use
            tracking tools.
          </p>
          <span className="font-lato text-[#62E4F5] text-sm font-medium">Download ExpenseAll from the App Store ↗</span>
        </a>
      </div>
    </div>
  </section>
);

const WhyChooseSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before="Why Choose"
        highlight="ExpenseAll?"
        subtitle="ExpenseAll brings everyday expense tracking and budget management together in one app. Record your transactions, understand your spending and keep your financial information organised."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {WHY_CHOOSE.map((item) => (
          <div key={item.title} className={`${PANEL} p-6 md:p-7`}>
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

const ExploreFeaturesSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before="Explore"
        highlight="ExpenseAll"
        after="Features"
        subtitle="Discover simple tools that make everyday expense management easier. Record purchases, manage payments and keep your financial activity organised."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {EXPLORE_FEATURES.map((item) => (
          <div key={item.title} className={`${PANEL} p-6 md:p-7`}>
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

const InstallSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before="How to Download and"
        highlight="Install"
        after="ExpenseAll"
        subtitle="Getting started with ExpenseAll is simple. Follow these steps to install the app and begin tracking your expenses."
      />

      <ol className="max-w-2xl mx-auto flex flex-col">
        {INSTALL_STEPS.map((step, index) => (
          <li
            key={step.title}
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

const ACTION_SCREENS = [
  { title: "Expense Dashboard", src: "/assets/expense-dashboard.svg" },
  { title: "Receipt scanner", src: "/assets/recipt-scanner.svg" },
  { title: "Voice Expense Entry", src: "/assets/voice-expense-entry.svg" },
  { title: "Budget Planning", src: "/assets/budget-planning.svg" },
];

const ActionSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading
        before="See"
        highlight="ExpenseAll"
        after="in Action"
        subtitle="Explore the ExpenseAll interface and see how its features help you manage everyday money. View the expense dashboard, receipt scanner, voice entry and budget screens to understand how the app works before installing it."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {ACTION_SCREENS.map((screen, index) => (
          <motion.div
            key={screen.title}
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

const FaqSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className="max-w-7xl mx-auto">
      <SectionHeading before="Frequently Asked" highlight="Questions" />
      <FeatureFAQ items={DOWNLOAD_FAQS} />
    </div>
  </section>
);

const FinalCta = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 py-12 md:py-16">
    <div className={`${PANEL} max-w-4xl mx-auto p-8 md:p-12 text-center flex flex-col items-center`}>
      <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight leading-[1.15] text-white">
        Start Managing Your <span className={GRADIENT_TEXT}>Expenses</span> with ExpenseAll
      </h2>
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4 max-w-2xl">
        Take control of your everyday spending with simple expense-tracking and
        budget-management tools. Record transactions, scan receipts, use voice
        entry and keep your bills organised.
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
