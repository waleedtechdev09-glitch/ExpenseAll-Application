import { BRAND_INFO, NAV_ITEMS } from "@/config/navigation";

/** Public address of the site, used for absolute links in structured data. */
export const SITE_URL = "https://expenseall.elexoft.com";

export const SITE_HEADER = {
  brandName: BRAND_INFO.name,
  logoSrc: BRAND_INFO.logoSrc,
  logoAlt: BRAND_INFO.altText ?? "Brand Logo",
  navItems: NAV_ITEMS,
  ctaLabel: "Contact us",
  ctaUrl: "/contact-us",
};

export const SITE_FOOTER = {
  brandName: "ExpenseAll",
  logoSrc: "/assets/expenselogo.png",
  tagline: "AI-powered expense management designed to simplify your finances.",
  links: [
    { label: "Solutions", href: "/solutions", underline: false },
    { label: "Features", href: "/features", underline: false },
    { label: "Pricing", href: "/#pricing", underline: false },
    { label: "Reviews", href: "/#reviews", underline: false },
    { label: "Contact", href: "/contact-us", underline: false },
    { label: "FAQs", href: "/#faqs", underline: false },
    { label: "Privacy Policy", href: "/privacy-policy", underline: true },
    { label: "Term & Condition", href: "/term-condition", underline: true },
  ],
  facebookUrl: "#",
  twitterUrl: "#",
  instagramUrl: "#",
  copyright: "© 2026 Smart Expense Tracker. All rights reserved.",
};
