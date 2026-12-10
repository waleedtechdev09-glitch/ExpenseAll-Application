import { HERO_DATA } from "@/config/hero";
import { faqData } from "@/config/FAQ_Data";
import { STATS_DATA } from "@/config/Stat_Data";
import * as features from "@/config/features";
import * as solutions from "@/config/solutions";
import * as download from "@/config/download";
import { BLOG_PAGE } from "@/config/blog";
import * as home from "@/config/home";
import { SITE_FOOTER, SITE_HEADER } from "@/config/site";
import { CONTACT_PAGE } from "@/config/contact";
import { PRIVACY_POLICY, TERMS_CONDITIONS } from "@/config/legal";
import { SEO } from "@/config/seo";
import { SUBFEATURES } from "@/config/subfeatures";

/**
 * Every section an admin can edit. `defaults` are the values from /config:
 * they are used until something is saved in Supabase (table site_content),
 * and they define the shape of the admin form.
 *
 * To make a new section editable: add an entry here, then read it in the
 * component with `useContent("<key>")`.
 */
export const CONTENT_SECTIONS = {
  "site.header": {
    label: "Header & Navigation",
    description: "Logo, brand name, menu links and the header button (every page).",
    defaults: SITE_HEADER,
  },
  "site.footer": {
    label: "Footer",
    description: "Footer logo, tagline, links, social media links and copyright (every page).",
    defaults: SITE_FOOTER,
  },
  hero: {
    label: "Home Hero & App Store Links",
    description: "Home page headline, hero image, stats and the Play Store / App Store links used on every page.",
    defaults: HERO_DATA,
  },
  "home.trackDaily": {
    label: "Home: Track Daily Expenses",
    description: "Feature callouts around the phone, demo button and video.",
    defaults: home.HOME_TRACK_DAILY,
  },
  "home.dailyIncome": {
    label: "Home: Income and Expenses",
    description: "Income/expense section with three feature rows.",
    defaults: home.HOME_DAILY_INCOME,
  },
  "home.stats": {
    label: "Home Stats Counter",
    description: "The animated numbers on the home page.",
    defaults: STATS_DATA,
  },
  "home.inAction": {
    label: "Home: See ExpenseAll in Action",
    description: "Heading and the iOS / Android demo videos.",
    defaults: home.HOME_IN_ACTION,
  },
  "home.ai": {
    label: "Home: AI Receipt Scanner & Voice Entry",
    description: "AI section heading, scanner steps and voice steps.",
    defaults: home.HOME_AI,
  },
  "home.budget": {
    label: "Home: Budget Planning",
    description: "Budget section text, image and feature rows.",
    defaults: home.HOME_BUDGET,
  },
  "home.offline": {
    label: "Home: Offline Expenses",
    description: "Offline section text, image and feature rows.",
    defaults: home.HOME_OFFLINE,
  },
  "home.reports": {
    label: "Home: Expense Reports",
    description: "Reports section text, image and feature rows.",
    defaults: home.HOME_REPORTS,
  },
  "home.pricing": {
    label: "Home: Pricing",
    description: "Pricing cards, prices, labels and button.",
    defaults: home.HOME_PRICING,
  },
  "home.testimonials": {
    label: "Home: Testimonials",
    description: "Reviews from users.",
    defaults: home.HOME_TESTIMONIALS,
  },
  "home.faqHeader": {
    label: "Home: FAQ Heading",
    description: "Heading, text and button above the home FAQs.",
    defaults: home.HOME_FAQ_HEADER,
  },
  "home.faqs": {
    label: "Home FAQs",
    description: "Frequently asked questions on the home page.",
    defaults: faqData,
  },
  "home.cta": {
    label: "Home: Start Tracking (bottom banner)",
    description: "Final call-to-action banner on the home page.",
    defaults: home.HOME_CTA,
  },
  features: {
    label: "Features Page",
    description: "Cards, steps and FAQs on /features.",
    defaults: {
      FEATURE_GRID: features.FEATURE_GRID,
      RECORD_OPTIONS: features.RECORD_OPTIONS,
      DAILY_OPTIONS: features.DAILY_OPTIONS,
      INCOME_BUDGET_STEPS: features.INCOME_BUDGET_STEPS,
      OFFLINE_STEPS: features.OFFLINE_STEPS,
      SPENDING_CARDS: features.SPENDING_CARDS,
      HOW_IT_WORKS_STEPS: features.HOW_IT_WORKS_STEPS,
      FEATURE_FAQS: features.FEATURE_FAQS,
      PAGE_TEXT: features.FEATURES_TEXT,
    },
  },
  subfeatures: {
    label: "Features Sub-Pages & Dropdown",
    description:
      "Each item is one tab in the Features dropdown and its own page at /features/<slug>. Use \"+ Add item\" to add a tab. Leave a field empty to hide that part of the page.",
    defaults: SUBFEATURES,
  },
  solutions: {
    label: "Solutions Page",
    description: "Cards, audience panels, steps and FAQs on /solutions.",
    defaults: {
      SOLUTION_TRACK_CARDS: solutions.SOLUTION_TRACK_CARDS,
      STUDENT_PANEL: solutions.STUDENT_PANEL,
      HOUSEHOLD_PANEL: solutions.HOUSEHOLD_PANEL,
      BUDGET_ITEMS: solutions.BUDGET_ITEMS,
      RECORD_ITEMS: solutions.RECORD_ITEMS,
      START_STEPS: solutions.START_STEPS,
      SOLUTION_FAQS: solutions.SOLUTION_FAQS,
      PAGE_TEXT: solutions.SOLUTIONS_TEXT,
    },
  },
  download: {
    label: "Download Page",
    description: "Lists, install steps, screenshots and FAQs on /download.",
    defaults: {
      WHY_CHOOSE: download.WHY_CHOOSE,
      EXPLORE_FEATURES: download.EXPLORE_FEATURES,
      INSTALL_STEPS: download.INSTALL_STEPS,
      ACTION_SCREENS: download.ACTION_SCREENS,
      DOWNLOAD_FAQS: download.DOWNLOAD_FAQS,
      PAGE_TEXT: download.DOWNLOAD_TEXT,
    },
  },
  contact: {
    label: "Contact Page",
    description: "Heading, form labels, button text and illustration on /contact-us.",
    defaults: CONTACT_PAGE,
  },
  blog: {
    label: "Blog Page",
    description: "Hero text, section headings and call-to-action on /blog.",
    defaults: BLOG_PAGE,
  },
  "legal.privacy": {
    label: "Privacy Policy",
    description: "Title, intro, date and every section of /privacy-policy (sections use Markdown).",
    defaults: PRIVACY_POLICY,
  },
  "legal.terms": {
    label: "Terms & Conditions",
    description: "Title, intro, date and every section of /term-condition (sections use Markdown).",
    defaults: TERMS_CONDITIONS,
  },
  seo: {
    label: "SEO: Page Titles & Descriptions",
    description: "Browser tab titles and Google search descriptions for each page.",
    defaults: SEO,
  },
} as const;

export type ContentKey = keyof typeof CONTENT_SECTIONS;
export type ContentOf<K extends ContentKey> = (typeof CONTENT_SECTIONS)[K]["defaults"];
export type SavedContent = Partial<Record<string, unknown>>;

/**
 * Pages of the website, with the sections that belong to each one.
 * The admin sidebar and the Site Content list both read this.
 * A section that is not listed here is still shown, under "Other".
 */
export const CONTENT_PAGES: { id: string; title: string; keys: ContentKey[] }[] = [
  { id: "every", title: "Every page", keys: ["site.header", "site.footer", "seo"] },
  {
    id: "home",
    title: "Home page",
    keys: [
      "hero",
      "home.trackDaily",
      "home.dailyIncome",
      "home.stats",
      "home.inAction",
      "home.ai",
      "home.budget",
      "home.offline",
      "home.reports",
      "home.pricing",
      "home.testimonials",
      "home.faqHeader",
      "home.faqs",
      "home.cta",
    ],
  },
  { id: "features", title: "Features page", keys: ["features", "subfeatures"] },
  { id: "solutions", title: "Solutions page", keys: ["solutions"] },
  { id: "download", title: "Download page", keys: ["download"] },
  { id: "contact", title: "Contact page", keys: ["contact"] },
  { id: "blog", title: "Blog page", keys: ["blog"] },
  { id: "legal", title: "Legal pages", keys: ["legal.privacy", "legal.terms"] },
];

export type ContentPageGroup = {
  id: string;
  title: string;
  sections: { key: ContentKey; label: string; description: string }[];
};

/** CONTENT_PAGES with each section's label filled in, in page order. Empty pages are dropped. */
export function getContentPages(): ContentPageGroup[] {
  const toSection = (key: ContentKey) => ({
    key,
    label: CONTENT_SECTIONS[key].label,
    description: CONTENT_SECTIONS[key].description,
  });
  const groups: ContentPageGroup[] = CONTENT_PAGES.map((page) => ({
    id: page.id,
    title: page.title,
    sections: page.keys.map(toSection),
  }));
  const placed = new Set<string>(CONTENT_PAGES.flatMap((page) => page.keys));
  const other = (Object.keys(CONTENT_SECTIONS) as ContentKey[]).filter((key) => !placed.has(key));
  if (other.length) groups.push({ id: "other", title: "Other", sections: other.map(toSection) });
  return groups.filter((group) => group.sections.length > 0);
}
