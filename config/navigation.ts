export interface NavItem {
  label: string;
  href: string;
}

export interface BrandConfig {
  name: string;
  logoSrc: string;
  altText?: string;
}

export const BRAND_INFO: BrandConfig = {
  name: "ExpenseAll",
  logoSrc: "/assets/expenselogo.png",
  altText: "Expense All Logo",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  // The Features dropdown is built from the admin "Features Sub-Pages & Dropdown" section.
  { label: "Features", href: "/features" },
  { label: "Blog", href: "/blog" },
  { label: "Download", href: "/download" },
];
