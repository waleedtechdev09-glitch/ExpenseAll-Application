import type { FeatureFAQItem } from "@/config/features";

export const WHY_CHOOSE = [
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

export const EXPLORE_FEATURES = [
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

export const INSTALL_STEPS = [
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

export const ACTION_SCREENS = [
  { title: "Expense Dashboard", src: "/assets/expense-dashboard.svg" },
  { title: "Receipt scanner", src: "/assets/recipt-scanner.svg" },
  { title: "Voice Expense Entry", src: "/assets/voice-expense-entry.svg" },
  { title: "Budget Planning", src: "/assets/budget-planning.svg" },
];

/** Headings, paragraphs and images on /download (supports *highlight* and **bold**). */
export const DOWNLOAD_TEXT = {
  heroTitleBefore: "Download",
  heroTitleHighlight: "ExpenseAll",
  heroTitleLine2: "Expense Tracker App",
  heroParagraphs: [
    "Keep your daily expenses organised with ExpenseAll. Track spending, manage income, scan receipts with AI and plan your budget in one simple app.",
    "Whether you want to manage personal expenses, keep track of household spending or understand your monthly budget, ExpenseAll gives you useful tools to manage your money.",
  ],
  heroCallout: "Download ExpenseAll on Android or iPhone and start tracking your expenses today.",
  heroImage: "/assets/solution-mockup.svg",
  deviceTitleBefore: "Download",
  deviceTitleHighlight: "ExpenseAll",
  deviceTitleAfter: "for Your Device",
  deviceSubtitle:
    "Choose your device and download ExpenseAll from its official app store. Install the app and start organising your everyday financial activity.",
  androidTitle: "ExpenseAll for Android",
  androidText:
    "Use ExpenseAll on your Android phone to record daily expenses, manage income and follow your budget. Download the app directly from Google Play and start tracking your spending.",
  androidLink: "Get ExpenseAll on Google Play ↗",
  iphoneTitle: "ExpenseAll for iPhone",
  iphoneText:
    "Manage your daily spending with ExpenseAll on your iPhone. Record expenses, scan receipts and keep your budget organised with easy-to-use tracking tools.",
  iphoneLink: "Download ExpenseAll from the App Store ↗",
  whyTitleBefore: "Why Choose",
  whyTitleHighlight: "ExpenseAll?",
  whySubtitle:
    "ExpenseAll brings everyday expense tracking and budget management together in one app. Record your transactions, understand your spending and keep your financial information organised.",
  exploreTitleBefore: "Explore",
  exploreTitleHighlight: "ExpenseAll",
  exploreTitleAfter: "Features",
  exploreSubtitle:
    "Discover simple tools that make everyday expense management easier. Record purchases, manage payments and keep your financial activity organised.",
  installTitleBefore: "How to Download and",
  installTitleHighlight: "Install",
  installTitleAfter: "ExpenseAll",
  installSubtitle:
    "Getting started with ExpenseAll is simple. Follow these steps to install the app and begin tracking your expenses.",
  actionTitleBefore: "See",
  actionTitleHighlight: "ExpenseAll",
  actionTitleAfter: "in Action",
  actionSubtitle:
    "Explore the ExpenseAll interface and see how its features help you manage everyday money. View the expense dashboard, receipt scanner, voice entry and budget screens to understand how the app works before installing it.",
  faqTitleBefore: "Frequently Asked",
  faqTitleHighlight: "Questions",
  ctaTitle: "Start Managing Your *Expenses* with ExpenseAll",
  ctaText:
    "Take control of your everyday spending with simple expense-tracking and budget-management tools. Record transactions, scan receipts, use voice entry and keep your bills organised.",
};
