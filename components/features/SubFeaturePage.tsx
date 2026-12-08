import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CalendarDays,
  Home,
  Receipt,
  ShoppingBag,
  ShoppingCart,
  Store,
  Tag,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import RichText from "@/components/RichText";
import FeatureFAQ from "@/components/features/FeatureFAQ";
import RevealOnScroll from "@/components/features/RevealOnScroll";
import type { HeroConfig } from "@/config/hero";
import type { SubFeature, SubFeatureIconCard } from "@/config/subfeatures";

const SECTION_X = "px-4 sm:px-6 md:px-8 lg:px-12 xl:px-24";

// Bottom banner: the same text on every sub-feature page.
const CTA_TITLE = "Start Tracking Expenses with *ExpenseAll*";
const CTA_TEXT =
  "Spend less time entering purchase details and keep your financial records organized. Download ExpenseAll, scan your receipts and make everyday expense tracking easier.";
const PANEL =
  "rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#142B50_0%,#0A1C37_100%)]";
const HIGHLIGHT = "text-[#4FD1FF] font-semibold";
const STORE_BUTTON =
  "flex items-center justify-center gap-3 h-12 px-4 bg-black border border-white rounded-lg hover:bg-neutral-900 transition-all duration-200 hover:scale-[1.02]";

const ICONS: Record<string, LucideIcon> = {
  store: Store,
  receipt: Receipt,
  wallet: Wallet,
  calendar: CalendarDays,
  tag: Tag,
  cart: ShoppingCart,
  utensils: UtensilsCrossed,
  bag: ShoppingBag,
  home: Home,
};

/** Keeps only entries the admin filled in, so empty placeholders stay hidden. */
const filled = <T,>(list: T[], key: keyof T): T[] =>
  list.filter((item) => String(item[key] ?? "").trim() !== "");

/** Blank line = new paragraph. */
const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const SectionTitle = ({ text, center = false, className = "" }: { text: string; center?: boolean; className?: string }) => (
  <h2
    className={`font-manrope text-3xl sm:text-4xl md:text-[40px] font-medium tracking-tight leading-[1.15] text-white ${
      center ? "text-center" : ""
    } ${className}`}
  >
    <RichText text={text} hl={HIGHLIGHT} />
  </h2>
);

const StoreButtons = ({ hero }: { hero: HeroConfig }) => (
  <div className="flex flex-wrap gap-3">
    <a href={hero.playStoreUrl} target="_blank" rel="noopener noreferrer" className={`${STORE_BUTTON} min-w-[170px]`}>
      <Image src={hero.playStoreBadge} alt="" width={22} height={22} className="object-contain" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[8px] uppercase tracking-wider text-white">Get it on</span>
        <span className="text-[14px] font-medium text-white mt-0.5">Google Play</span>
      </span>
    </a>
    <a href={hero.appStoreUrl} target="_blank" rel="noopener noreferrer" className={`${STORE_BUTTON} min-w-[170px]`}>
      <Image src={hero.appStoreBadge} alt="" width={22} height={22} className="object-contain" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[8px] tracking-wider text-white">Download on the</span>
        <span className="text-[14px] font-medium text-white mt-0.5">App Store</span>
      </span>
    </a>
  </div>
);

const ImageBox = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`relative w-full ${className}`}>
    <Image src={src} alt={alt} fill className="object-contain" sizes="(min-width: 1024px) 45vw, 90vw" />
  </div>
);

const IconCard = ({ item }: { item: SubFeatureIconCard }) => {
  const Icon = ICONS[item.iconName] ?? Check;
  return (
    <div className={`${PANEL} p-6 flex flex-col gap-4`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6C63FF]/20 text-[#A8A3FF]">
        <Icon size={20} strokeWidth={2} />
      </span>
      <h3 className="font-manrope text-lg font-semibold text-white">{item.title}</h3>
      <p className="font-lato text-sm leading-relaxed text-slate-300">{item.description}</p>
    </div>
  );
};

export default function SubFeaturePage({ page, hero }: { page: SubFeature; hero: HeroConfig }) {
  const heroPoints = page.heroPoints.filter((point) => point.trim() !== "");
  const steps = filled(page.steps, "title");
  const infoItems = filled(page.infoItems, "title");
  const whyCards = filled(page.whyCards, "title");
  const everydayCards = filled(page.everydayCards, "title");
  const manageLinks = filled(page.manageLinks, "label");
  const faqs = filled(page.faqs, "question");

  return (
    <div className="bg-[linear-gradient(180deg,#081B3A_0%,#0E2A5E_44.37%,#081B3A_100%)] min-h-screen w-full overflow-x-clip text-white">
      <RevealOnScroll />

      {/* ---------- Hero ---------- */}
      <section className={`relative w-full mt-18 lg:mt-4 ${SECTION_X} pt-10 sm:pt-14 lg:pt-20 pb-0`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col items-start min-w-0">
            <h1 className="mt-0 font-manrope text-4xl sm:text-5xl lg:text-[52px] font-medium tracking-tight leading-[1.1] text-white">
              <RichText text={page.heroTitle} hl={HIGHLIGHT} />
            </h1>

            {page.heroText && (
              <p className="mt-6 font-lato text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
                {page.heroText}
              </p>
            )}

            <div className="mt-8">
              <StoreButtons hero={hero} />
            </div>

            {heroPoints.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {heroPoints.map((point, i) => (
                  <li key={i} className="flex items-center gap-2 font-lato text-sm text-slate-300">
                    <Check size={16} className="text-cyan-400" />
                    {point}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {page.heroImage && (
            <div data-reveal="right" className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/5]">
                {/* Glow behind the image, same as the landing page hero */}
                <div
                  className="absolute w-[300px] h-[300px] md:w-[340px] md:h-[340px] lg:w-[400px] lg:h-[400px] rounded-full blur-[110px] opacity-30 pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ background: "linear-gradient(135deg, #4FD1FF 0%, #6C63FE 100%)" }}
                />
                <div className="today-float absolute inset-0">
                  <Image src={page.heroImage} alt={page.label} fill priority className="object-contain" sizes="(min-width: 1024px) 45vw, 90vw" />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- What is it? ---------- */}
      {(page.whatText || page.whatImage) && (
        <section className={`${SECTION_X} pt-8 pb-16 md:pt-10 md:pb-20`}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {page.whatImage && (
              <div data-reveal="right" className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[400px] aspect-[4/5]">
                  <Image src={page.whatImage} alt="" fill className="object-contain" sizes="(min-width: 1024px) 40vw, 90vw" />
                </div>
              </div>
            )}
            <div data-reveal="right" className={`${page.whatImage ? "lg:col-span-7" : "lg:col-span-12"} flex flex-col gap-5`}>
              {page.whatTitle && <SectionTitle text={page.whatTitle} />}
              {paragraphs(page.whatText).map((p, i) => (
                <p key={i} className="font-lato text-base md:text-[17px] text-slate-300 leading-relaxed">{p}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- How it works ---------- */}
      {steps.length > 0 && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              {page.stepsTitle && <SectionTitle text={page.stepsTitle} center />}
              {page.stepsSubtitle && (
                <p className="mt-4 font-lato text-slate-300 text-base leading-relaxed">{page.stepsSubtitle}</p>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {steps.map((step, i) => (
                <div key={i} className={`${PANEL} p-7 md:p-8`}>
                  <h3 className="font-manrope text-lg md:text-xl font-semibold text-white">
                    <span className="text-cyan-400">{String(i + 1).padStart(2, "0")}</span> . {step.title}
                  </h3>
                  <p className="mt-3 font-lato text-sm md:text-base leading-relaxed text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- What information / what it does ---------- */}
      {(page.infoTitle || infoItems.length > 0 || page.infoImage) && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div data-reveal="right" className="lg:col-span-7 flex flex-col gap-6">
              {page.infoTitle && <SectionTitle text={page.infoTitle} />}
              {page.infoText && <p className="font-lato text-base md:text-[17px] text-slate-300 leading-relaxed">{page.infoText}</p>}
              <div className="flex flex-col gap-7 mt-2">
                {infoItems.map((item, i) => {
                  const Icon = ICONS[item.iconName] ?? Check;
                  return (
                    <div key={i} className="flex gap-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6C63FF]/20 text-[#A8A3FF]">
                        <Icon size={20} strokeWidth={2} />
                      </span>
                      <div>
                        <h3 className="font-manrope text-lg font-semibold text-white">{item.title}</h3>
                        <p className="mt-1.5 font-lato text-sm md:text-[15px] italic leading-relaxed text-slate-400">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {page.infoImage && (
              <div data-reveal="right" className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[380px] aspect-[4/5]">
                  <Image src={page.infoImage} alt="" fill className="object-contain" sizes="(min-width: 1024px) 40vw, 90vw" />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- Why use it ---------- */}
      {(page.whyTitle || whyCards.length > 0) && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              {page.whyTitle && <SectionTitle text={page.whyTitle} center />}
              {page.whySubtitle && <p className="mt-4 font-lato text-slate-300 text-base leading-relaxed">{page.whySubtitle}</p>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-5xl mx-auto">
              {whyCards.map((card, i) => (
                <div key={i} className={`${PANEL} p-6 md:p-7`}>
                  <h3 className="font-manrope text-base md:text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 font-lato text-sm leading-relaxed text-slate-300">{card.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-full bg-[#6C63FF] text-white text-sm font-medium transition-all duration-300 hover:bg-[#5B54E8] hover:shadow-lg hover:shadow-[#6C63FF]/30 active:scale-95"
              >
                Get ExpenseAll <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Everyday purchases ---------- */}
      {(page.everydayTitle || everydayCards.length > 0) && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              {page.everydayTitle && <SectionTitle text={page.everydayTitle} center />}
              {page.everydaySubtitle && <p className="mt-4 font-lato text-slate-300 text-base leading-relaxed">{page.everydaySubtitle}</p>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {everydayCards.map((item, i) => (
                <IconCard key={i} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- Manage your expenses ---------- */}
      {(page.manageTitle || page.manageText || page.manageImage) && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div data-reveal="right" className="lg:col-span-6 flex flex-col gap-6">
              {page.manageTitle && <SectionTitle text={page.manageTitle} />}
              {paragraphs(page.manageText).map((p, i) => (
                <p key={i} className="font-lato text-base md:text-[17px] text-slate-300 leading-relaxed">{p}</p>
              ))}
              {manageLinks.length > 0 && (
                <div className="flex flex-wrap gap-x-6 gap-y-3">
                  {manageLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="font-lato text-sm text-cyan-400 underline underline-offset-4 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {page.manageImage && (
              <div data-reveal="zoom" className="lg:col-span-6">
                <div className="relative w-full aspect-[4/3]">
                  <Image src={page.manageImage} alt="" fill className="object-contain" sizes="(min-width: 1024px) 50vw, 90vw" />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---------- FAQ ---------- */}
      {faqs.length > 0 && (
        <section className={`${SECTION_X} py-16 md:py-20`}>
          <div className="max-w-4xl mx-auto">
            {page.faqTitle && <SectionTitle text={page.faqTitle} center className="mb-10" />}
            <FeatureFAQ items={faqs} />
          </div>
        </section>
      )}

      {/* ---------- Bottom banner ---------- */}
      <section className={`${SECTION_X} pt-8 pb-20`}>
        <div className="max-w-5xl mx-auto rounded-2xl border border-white/10 bg-[#0E2A5E]/60 px-6 py-12 md:px-12 flex flex-col items-center text-center gap-6">
          <SectionTitle text={CTA_TITLE} center />
          <p className="font-lato text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">{CTA_TEXT}</p>
          <StoreButtons hero={hero} />
        </div>
      </section>
    </div>
  );
}
