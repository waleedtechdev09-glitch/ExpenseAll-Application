/**
 * Sub-feature pages (/features/<slug>). Each item is one tab in the
 * Features dropdown of the header and one page with the same layout.
 * Edit them in /admin -> "Features Sub-Pages & Dropdown".
 *
 * Empty text, image or list entries are hidden on the website, so a page
 * only shows the sections that have content.
 */

export interface SubFeatureCard {
  title: string;
  description: string;
}

export interface SubFeatureIconCard extends SubFeatureCard {
  /** One of: store, receipt, wallet, calendar, tag, cart, utensils, bag, home */
  iconName: string;
}

export interface SubFeatureLink {
  label: string;
  href: string;
}

export interface SubFeatureFAQ {
  question: string;
  answer: string;
}

export interface SubFeature {
  /** URL part: the page is /features/<slug>. Lowercase, dashes, no spaces. */
  slug: string;
  /** Dropdown text and breadcrumb. */
  label: string;
  metaTitle: string;
  metaDescription: string;

  // Hero
  heroTitle: string; // *word* is highlighted
  heroText: string;
  heroImage: string;
  heroPoints: string[]; // short check-list under the store buttons

  // What is it? (image left, text right)
  whatTitle: string;
  whatText: string; // blank line = new paragraph
  whatImage: string;

  // How it works (numbered cards)
  stepsTitle: string;
  stepsSubtitle: string;
  steps: SubFeatureCard[];

  // What information / what it does (text left, image right)
  infoTitle: string;
  infoText: string;
  infoItems: SubFeatureIconCard[];
  infoImage: string;

  // Why use it (2 x 2 cards + button)
  whyTitle: string;
  whySubtitle: string;
  whyCards: SubFeatureCard[];

  // Everyday uses (4 icon cards)
  everydayTitle: string;
  everydaySubtitle: string;
  everydayCards: SubFeatureIconCard[];

  // Manage your expenses (text + links, image right)
  manageTitle: string;
  manageText: string; // blank line = new paragraph
  manageLinks: SubFeatureLink[];
  manageImage: string;

  // FAQ
  faqTitle: string;
  faqs: SubFeatureFAQ[];

  // Bottom banner
  ctaTitle: string;
  ctaText: string;
}

/** A sub-feature with every field present but empty (used for the new pages). */
const blankSubFeature = (slug: string, label: string, heroTitle: string): SubFeature => ({
  slug,
  label,
  metaTitle: `${label} | ExpenseAll`,
  metaDescription: "",
  heroTitle,
  heroText: "",
  heroImage: "",
  heroPoints: [""],
  whatTitle: "",
  whatText: "",
  whatImage: "",
  stepsTitle: "",
  stepsSubtitle: "",
  steps: [{ title: "", description: "" }],
  infoTitle: "",
  infoText: "",
  infoItems: [{ iconName: "", title: "", description: "" }],
  infoImage: "",
  whyTitle: "",
  whySubtitle: "",
  whyCards: [{ title: "", description: "" }],
  everydayTitle: "",
  everydaySubtitle: "",
  everydayCards: [{ iconName: "", title: "", description: "" }],
  manageTitle: "",
  manageText: "",
  manageLinks: [{ label: "", href: "" }],
  manageImage: "",
  faqTitle: "",
  faqs: [{ question: "", answer: "" }],
  ctaTitle: "",
  ctaText: "",
});

export const SUBFEATURES: SubFeature[] = [
  {
    slug: "ai-receipt-scanner",
    label: "AI Receipt Scanner",
    metaTitle: "AI Receipt Scanner | ExpenseAll",
    metaDescription:
      "Scan paper receipts with your phone. ExpenseAll reads the merchant, amount, date and category so you can review and save the expense.",
    heroTitle: "*AI Receipt Scanner* for Easy Expense Tracking",
    heroText:
      "Turn paper receipts into digital expense records with ExpenseAll. Take a picture of your receipt or select an existing image from your phone. AI identifies important purchase details so you can review and save your expense without entering everything manually.",
    heroImage: "/assets/sub-feature-hero.svg",
    heroPoints: ["Capture a Receipt", "Review the Details", "Save Your Expense"],

    whatTitle: "What Is an *AI Receipt Scanner*?",
    whatText:
      "An AI receipt scanner is a tool that reads information from receipt images and converts it into digital records. Instead of typing every purchase detail yourself, you can use your phone camera to capture a receipt and let AI identify the available information.\n\nExpenseAll brings this feature into your personal expense tracker. Whether you have a grocery receipt, shopping bill or restaurant receipt, you can scan the image and prepare an expense entry for review.",
    whatImage: "/assets/recipt-scanner.svg",

    stepsTitle: "How ExpenseAll's *AI Receipt Scanner* Works",
    stepsSubtitle:
      "Record purchases from paper receipts in four simple steps. Review the details before saving them to your expense history.",
    steps: [
      {
        title: "Capture Your Receipt",
        description:
          "Open the receipt scanner and take a clear picture of your paper receipt. You can also choose an existing receipt image from your phone.",
      },
      {
        title: "Let AI Read the Receipt",
        description:
          "ExpenseAll processes the receipt image and identifies available information such as the merchant name, purchase amount, date and suggested category.",
      },
      {
        title: "Review the Details",
        description:
          "Check the information identified by AI. Review the amount, date and other details and correct anything that needs attention.",
      },
      {
        title: "Save Your Expense",
        description:
          "Once the information looks correct, save the expense entry. Your purchase becomes part of your financial records and transaction history.",
      },
    ],

    infoTitle: "What Information Can *AI Extract* from a Receipt?",
    infoText:
      "ExpenseAll helps identify important purchase details printed on your receipt. Review the suggested information before saving your expense.",
    infoItems: [
      {
        iconName: "store",
        title: "Merchant Name",
        description:
          "Recognize the store or business name printed on your receipt. This helps you identify where you made a purchase.",
      },
      {
        iconName: "receipt",
        title: "Purchase Amount",
        description:
          "Identify the available purchase amount from the receipt. Review the suggested amount before saving your expense.",
      },
      {
        iconName: "calendar",
        title: "Purchase Date",
        description:
          "Find the transaction date printed on the receipt. Keep your expense records organized according to when purchases were made.",
      },
      {
        iconName: "tag",
        title: "Expense Category",
        description:
          "Identify a suggested category for organizing your purchase. Review the category and make changes when needed.",
      },
    ],
    infoImage: "/assets/ai-extract.svg",

    whyTitle: "Why Use an *AI Receipt Scanner*?",
    whySubtitle:
      "Recording every purchase by hand can take time. ExpenseAll helps turn receipt information into expense entries that you can review and save.",
    whyCards: [
      {
        title: "Reduce Manual Data Entry",
        description: "Let AI identify available receipt information and prepare an expense entry for review.",
      },
      {
        title: "Save Time Recording Purchases",
        description: "Capture a receipt and let ExpenseAll process the information with fewer manual steps.",
      },
      {
        title: "Keep Expense Records Organized",
        description: "Turn receipt information into digital expense entries and keep your purchases together.",
      },
      {
        title: "Review Your Spending Easily",
        description:
          "Use saved expenses with your transaction history and financial reports to understand your spending.",
      },
    ],

    everydayTitle: "Scan Receipts for *Everyday Purchases*",
    everydaySubtitle:
      "ExpenseAll's receipt scanner can help you record different types of everyday purchases.",
    everydayCards: [
      {
        iconName: "cart",
        title: "Grocery Shopping",
        description:
          "Keep a record of grocery purchases and add their details to your expense history. Review your grocery spending whenever needed.",
      },
      {
        iconName: "utensils",
        title: "Restaurant Purchases",
        description:
          "Record restaurant bills and food purchases without manually entering every detail. Keep your dining expenses organized.",
      },
      {
        iconName: "bag",
        title: "Shopping and Retail",
        description:
          "Scan receipts from shops and stores to prepare expense entries. Review your shopping purchases alongside other transactions.",
      },
      {
        iconName: "home",
        title: "Household Expenses",
        description:
          "Keep track of regular household purchases and daily spending. Build a clearer record of your spending.",
      },
    ],

    manageTitle: "Manage Your Expenses with *ExpenseAll*",
    manageText:
      "Receipt scanning is one part of managing your personal finances. ExpenseAll also provides tools to record income, track expenses and plan your weekly or monthly budget. After saving scanned expenses, review your transactions through the financial dashboard and expense reports.\n\nPlease note: Regular expense tracking supports offline use, but AI receipt scanning requires an internet connection.",
    manageLinks: [
      { label: "Daily Expense Tracking", href: "/features#daily-expenses" },
      { label: "Budget Planning", href: "/features#income" },
      { label: "Expense Reports", href: "/features#understand-spending" },
    ],
    manageImage: "/assets/total-expense.svg",

    faqTitle: "Frequently Asked *Questions*",
    faqs: [
      {
        question: "What is an AI receipt scanner?",
        answer:
          "An AI receipt scanner reads information from a receipt image and converts it into digital expense details that you can review and save.",
      },
      {
        question: "Can I scan receipts using my phone?",
        answer:
          "Yes. Take a picture of your receipt with your phone camera, or choose an existing receipt image from your phone.",
      },
      {
        question: "What information can ExpenseAll extract?",
        answer:
          "ExpenseAll can identify the merchant name, purchase amount, purchase date and a suggested expense category when they are visible on the receipt.",
      },
      {
        question: "Can I edit the scanned receipt information?",
        answer:
          "Yes. Review the suggested details and change any amount, date, category or other field before you save the expense.",
      },
      {
        question: "Does AI receipt scanning work offline?",
        answer:
          "No. AI receipt scanning requires an internet connection. Regular expense tracking supports offline use.",
      },
      {
        question: "Can I use ExpenseAll for grocery and shopping expenses?",
        answer:
          "Yes. You can scan grocery, shopping, restaurant and household receipts and save them as expense entries.",
      },
      {
        question: "Is ExpenseAll available for Android and iPhone?",
        answer:
          "Yes. ExpenseAll is available on Google Play and the App Store.",
      },
    ],

    ctaTitle: "Start Tracking Expenses with *ExpenseAll*",
    ctaText:
      "Spend less time entering purchase details and keep your financial records organized. Download ExpenseAll, scan your receipts and make everyday expense tracking easier.",
  },
  blankSubFeature("voice-expense-tracker", "Voice Expense Tracker", "*Voice Expense Tracker*"),
  blankSubFeature("daily-expense-tracker", "Daily Expense Tracker", "*Daily Expense Tracker*"),
  blankSubFeature("monthly-budget-planner", "Monthly Budget Planner", "*Monthly Budget Planner*"),
  blankSubFeature("income-expense-tracker", "Income & Expense Tracker", "*Income & Expense Tracker*"),
  blankSubFeature("offline-expense-tracker", "Offline Expense Tracker", "*Offline Expense Tracker*"),
  blankSubFeature("bill-reminders", "Bill Reminders", "*Bill Reminders*"),
  blankSubFeature("expense-reports", "Expense Reports", "*Expense Reports*"),
  blankSubFeature("multiple-accounts", "Multiple Accounts", "*Multiple Accounts*"),
];
