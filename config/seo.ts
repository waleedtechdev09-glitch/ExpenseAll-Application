/** Browser tab title and search-engine description for each page. */
export const SEO = {
  home: { title: "ExpenseAll ", description: "Manage your expenses efficiently with ExpenseAll." },
  features: {
    title: "Features | ExpenseAll",
    description: "Explore ExpenseAll features: add expenses manually, scan receipts with AI, record by voice, plan budgets, track offline and review spending reports.",
  },
  solutions: {
    title: "Solutions | ExpenseAll",
    description: "ExpenseAll solutions for students, households and everyday expense tracking, including budgets, receipt scanning, voice entry and offline tracking.",
  },
  download: {
    title: "Download | ExpenseAll",
    description: "Download ExpenseAll expense tracker for Android on Google Play or iPhone on the App Store. Track spending, manage income and plan your monthly budget.",
  },
  blog: {
    title: "Blog | ExpenseAll",
    description: "Money management tips and guides from ExpenseAll: track daily expenses, create a monthly budget and manage your money with simple steps.",
  },
  privacy: { title: "Privacy Policy | ExpenseAll", description: "How ExpenseAll collects, uses, stores and protects your information." },
  terms: { title: "Terms & Conditions | ExpenseAll", description: "The terms and conditions for using the ExpenseAll application." },
};

export type SeoPage = keyof typeof SEO;
