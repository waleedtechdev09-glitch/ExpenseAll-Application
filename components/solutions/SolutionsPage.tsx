"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HERO_DATA } from "@/config/hero";
import FeatureFAQ from "@/components/features/FeatureFAQ";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import {
  BUDGET_ITEMS,
  HOUSEHOLD_PANEL,
  RECORD_ITEMS,
  SOLUTION_FAQS,
  SOLUTION_TRACK_CARDS,
  START_STEPS,
  STUDENT_PANEL,
  SolutionItem,
} from "@/config/solutions";

const GRADIENT_TEXT =
  "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-bold";

const PANEL = "rounded-2xl border border-white/10 bg-[#0E2A5E]/35";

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
      {before} <span className="text-[#62E4F5]">{highlight}</span>
      {after ? ` ${after}` : ""}
    </h2>
    {subtitle && (
      <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-[17px] leading-relaxed mt-4">
        {subtitle}
      </p>
    )}
  </div>
);

const ItemList = ({ items }: { items: SolutionItem[] }) => (
  <div className="flex flex-col">
    {items.map((item) => (
      <div
        key={item.title}
        className="py-5 first:pt-0 border-b border-white/10 last:border-b-0"
      >
        <div className="flex items-center gap-3 mb-1.5">
          {item.iconSrc && (
            <Image src={item.iconSrc} alt="" width={20} height={20} />
          )}
          <h3 className="font-manrope text-base sm:text-lg font-semibold text-white">
            {item.title}
          </h3>
        </div>
        <p className="font-lato text-slate-300 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    ))}
  </div>
);

// ---------- Hero ----------

const SolutionsHero = () => (
  <section className="relative w-full mt-18 lg:mt-4 text-white px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24 pt-6 sm:pt-10 md:pt-14 lg:pt-20 pb-8 sm:pb-10">
    <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-6 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
        <h1 className="font-manrope text-4xl md:text-[42px] lg:text-[50px] xl:text-[54px] font-normal tracking-tight leading-[1.15] mb-5">
          Personal <span className="text-cyan-400 font-bold">Expense Tracker</span>{" "}
          for Daily and Household Budget Management
        </h1>

        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-4">
          Keep track of your money with ExpenseAll. Record daily expenses,
          manage income and plan your budget in one simple app. Whether you are
          a student, overseeing personal spending or looking after household
          costs, ExpenseAll helps you organise your finances.
        </p>
        <p className="font-lato text-white/90 text-sm sm:text-[15px] lg:text-[17px] leading-relaxed max-w-md lg:max-w-xl mb-8">
          Record purchases manually, scan receipts with AI or use voice entry.
          You can also manage expenses offline and review your spending history
          whenever you need it.
        </p>

        <div className="flex flex-row flex-wrap items-center gap-3">
          <a
            href={HERO_DATA.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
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
            className="flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
          >
            <Image src={HERO_DATA.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] tracking-wider text-white">Download on the</span>
              <span className="text-[16px] font-medium text-white mt-0.5">App Store</span>
            </span>
          </a>
        </div>
      </div>

      {/* Same entrance animation as the home page Hero image */}
      <motion.div
        className="relative w-full h-[380px] sm:h-[460px] md:h-[420px] lg:h-[500px] xl:h-[600px] z-10 md:col-span-1 lg:col-span-5 xl:col-span-6"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Highlight glow behind the mockup, same style as the home Hero */}
        <div
          className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[420px] lg:h-[420px] rounded-full blur-[110px] opacity-30 pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)",
          }}
        />
        <div className="today-float absolute inset-0">
          <Image
            src="/assets/solution-mockup.svg"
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

// ---------- Intro + cards ----------

const IntroSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto">
      <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight text-white mb-4">
        Personal Expense Tracker : Keep Your{" "}
        <span className="text-[#62E4F5] font-bold">Money Organized</span>
      </h2>
      <div className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed flex flex-col gap-4 max-w-5xl">
        <p>
          Small purchases can take a big part of your monthly income. Food,
          shopping, transport and bills all add up. Without proper records, it
          can be difficult to remember where your money went.
        </p>
        <p>
          ExpenseAll works as a personal expense tracker that helps you record
          income and spending in one place. Review your transactions and check
          your spending categories to understand your daily financial activity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-8">
        {SOLUTION_TRACK_CARDS.map((card) => (
          <div key={card.title} className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)] p-6 sm:p-7 md:p-8 flex flex-col gap-4">
            <h3 className="font-manrope text-base sm:text-lg lg:text-xl font-semibold text-white leading-snug md:whitespace-nowrap">
              {card.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- Student / household panels ----------

const AudiencePanel = ({
  id,
  panel,
}: {
  id: string;
  panel: {
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    paragraphs: string[];
    items: SolutionItem[];
  };
}) => (
  <div id={id} className="rounded-2xl bg-[#FFFFFF1A] p-6 sm:p-8 lg:p-10 flex flex-col gap-6 scroll-mt-24">
    <h2 className="font-manrope text-2xl sm:text-3xl font-semibold tracking-tight leading-tight text-white">
      {panel.titleBefore} <span className="text-[#62E4F5]">{panel.titleHighlight}</span>{" "}
      {panel.titleAfter}
    </h2>
    <div className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed flex flex-col gap-4">
      {panel.paragraphs.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
    </div>
    <ItemList items={panel.items} />
  </div>
);

const AudienceSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-6 md:pt-8 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
      <AudiencePanel id="students" panel={STUDENT_PANEL} />
      <AudiencePanel id="household" panel={HOUSEHOLD_PANEL} />
    </div>
  </section>
);

// ---------- Pakistan ----------

const PakistanSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-6 md:pt-8 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-5">
          <h2 className="font-manrope text-3xl sm:text-4xl font-normal tracking-tight leading-[1.15] text-white">
            <span className="text-[#62E4F5] font-bold">Expense Tracker</span> in Pakistan: Track Every Rupee
          </h2>
          <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
            From grocery shopping and fuel to mobile top-ups and electricity
            bills, everyday expenses can add up quickly in Pakistan. Keeping a
            record of these purchases helps you understand where your money
            goes.
          </p>
          <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
            ExpenseAll lets you record income and expenses using rupee amounts.
            For example, you can record Rs. 500 for groceries or Rs. 2,000 for a
            monthly utility payment. Review your transactions and plan your
            spending according to your needs.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div data-reveal="zoom" className="relative w-full max-w-sm h-[260px] sm:h-[300px]">
            <Image
              src="/assets/today-expense.svg"
              alt="Today's expenses summary"
              fill
              className="object-contain today-float"
              sizes="(max-width: 1024px) 90vw, 384px"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-10">
        {SOLUTION_TRACK_CARDS.map((card) => (
          <div key={card.title} className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)] p-6 sm:p-7 md:p-8 flex flex-col gap-4">
            <h3 className="font-manrope text-base sm:text-lg lg:text-xl font-semibold text-white leading-snug md:whitespace-nowrap">
              {card.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- Budgets ----------

const BudgetSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-5">
        <h2 className="font-manrope text-3xl sm:text-4xl font-normal tracking-tight leading-[1.15] text-white">
          Plan Weekly and Monthly <span className="text-[#62E4F5] font-bold">Budgets</span>
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
          Tracking expenses shows where your money went. A budget helps you
          decide how much you want to spend before the month is over. ExpenseAll
          combines expense records with Budget Planning so you can follow your
          spending more easily.
        </p>
        <ItemList items={BUDGET_ITEMS} />
      </div>
      <div data-reveal="left" className="lg:col-span-5 relative w-full max-w-[300px] mx-auto h-[420px] sm:h-[480px]">
        <Image
          src="/assets/budget-phone.svg"
          alt="ExpenseAll budget screen"
          fill
          className="object-contain"
          sizes="300px"
        />
      </div>
    </div>
  </section>
);

// ---------- Record expenses ----------

const RecordSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="left" className="lg:col-span-5 relative w-full max-w-[300px] mx-auto h-[420px] sm:h-[480px] order-2 lg:order-1">
        <Image
          src="/assets/scanning.svg"
          alt="Receipt scanning and voice entry in ExpenseAll"
          fill
          className="object-contain"
          sizes="300px"
        />
      </div>
      <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-5 order-1 lg:order-2">
        <h2 className="font-manrope text-3xl sm:text-4xl font-normal tracking-tight leading-[1.15] text-white">
          Record Expenses with AI Receipt{" "}
          <span className="text-[#62E4F5]">Scanning and Voice Entry</span>
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed">
          Entering every purchase by hand can take time. ExpenseAll offers
          additional ways to record your expenses.
        </p>
        <ItemList items={RECORD_ITEMS} />
      </div>
    </div>
  </section>
);

// ---------- Offline ----------

const OfflineSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
      <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-5">
        <h2 className="font-manrope text-3xl sm:text-4xl font-normal tracking-tight leading-[1.15] text-white">
          Track Expenses Without an{" "}
          <span className="text-[#62E4F5]">Internet Connection</span>
        </h2>
        <div className="font-lato text-slate-300 text-sm sm:text-[15px] leading-relaxed flex flex-col gap-4">
          <p>
            You may not always have internet access when making a purchase.
            ExpenseAll supports offline expense recording so you can continue
            managing regular expenses without an active connection.
          </p>
          <p>
            When your internet connection returns, supported changes can sync
            with your cloud records. AI recognition and cloud synchronisation
            require an internet connection.
          </p>
        </div>
      </div>
      <div data-reveal="left" className="lg:col-span-5 relative w-full max-w-[300px] mx-auto h-[420px] sm:h-[480px]">
        <Image
          src="/assets/internet.svg"
          alt="Offline expense tracking in ExpenseAll"
          fill
          className="object-contain"
          sizes="300px"
        />
      </div>
    </div>
  </section>
);

// ---------- Start ----------

const StartSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-8 md:pb-10">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 md:mb-10">
        <h2 className="font-manrope text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-tight text-white">
          How to Start Tracking Expenses with{" "}
          <span className="text-[#62E4F5]">ExpenseAll</span>
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed mt-3">
          Getting started is simple. Follow these steps to organise your financial records.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {START_STEPS.map((step) => (
          <div
            key={step.step}
            className="rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)] p-6 sm:p-7 flex flex-col gap-3"
          >
            <h3 className="font-manrope text-base sm:text-lg font-semibold text-white">
              {step.step}: {step.title}
            </h3>
            <p className="font-lato text-slate-300 text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- FAQ + CTA ----------

const FaqSection = () => (
  <section className="relative w-full text-white px-4 sm:px-6 md:px-12 lg:px-24 pt-8 md:pt-12 pb-14 md:pb-20">
    <div className="max-w-6xl mx-auto">
      <SectionHeading before="Frequently Asked" highlight="Questions" />
      <FeatureFAQ items={SOLUTION_FAQS} />

      <div className={`${PANEL} mt-14 md:mt-20 px-6 py-10 sm:px-10 sm:py-12 text-center`}>
        <h2 className="font-manrope text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white mb-4">
          Start Managing Your Money with <span className={GRADIENT_TEXT}>ExpenseAll</span>
        </h2>
        <p className="font-lato text-slate-300 text-sm sm:text-[15px] md:text-base leading-relaxed max-w-2xl mx-auto mb-8">
          Take a clearer look at your daily spending and monthly budget. Record
          income, organise purchases and review your expenses in one place.
          Download ExpenseAll and make everyday expense tracking easier.
        </p>
        <div className="flex flex-row flex-wrap items-center justify-center gap-4">
          <a
            href={HERO_DATA.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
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
            className="flex items-center justify-center gap-3 w-[160px] h-12 px-3 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.03]"
          >
            <Image src={HERO_DATA.appStoreBadge} alt="" width={24} height={24} className="object-contain" />
            <span className="flex flex-col items-start leading-none">
              <span className="text-[8px] tracking-wider text-white">Download on the</span>
              <span className="text-[16px] font-medium text-white mt-0.5">App Store</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
);

// ---------- Page ----------

const SolutionsPage = () => {
  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-hidden">
      <RevealOnScroll />
      <SolutionsHero />
      <IntroSection />
      <AudienceSection />
      <PakistanSection />
      <BudgetSection />
      <RecordSection />
      <OfflineSection />
      <StartSection />
      <FaqSection />
    </div>
  );
};

export default SolutionsPage;
