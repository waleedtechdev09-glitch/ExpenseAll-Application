import type { LucideIcon } from "lucide-react";
import { ChartColumn, ChartPie, Receipt, WifiOff } from "lucide-react";

export interface FeatureGridItem {
  title: string;
  description: string;
  linkLabel: string;
  anchor: string;
  /** Image path from /public. Preferred when set. */
  iconSrc?: string;
  /** Lucide fallback for cards without a matching image. */
  icon?: LucideIcon;
}

export interface FeatureStep {
  title: string;
  description: string;
}

export interface FeatureBlock {
  title: string;
  description: string;
  imageSrc?: string;
}

export interface FeatureFAQItem {
  question: string;
  answer: string;
}

export const FEATURE_GRID: FeatureGridItem[] = [
  {
    title: "AI Receipt Scanner",
    description:
      "Take a picture of your receipt and let ExpenseAll identify the purchase details. Review the information before saving your expense.",
    linkLabel: "Explore AI Receipt Scanner",
    anchor: "#record-expenses",
    iconSrc: "/assets/explore-icon.svg",
  },
  {
    title: "Voice Expense Tracking",
    description:
      "Speak the amount and purpose of your purchase. ExpenseAll prepares an expense entry for you to review before saving.",
    linkLabel: "Explore Voice Expense Tracking",
    anchor: "#record-expenses",
    iconSrc: "/assets/voice-icon.svg",
  },
  {
    title: "Daily Expense Tracking",
    description:
      "Record groceries, transport, shopping and other everyday purchases. Keep your transactions organized so you can review spending whenever needed.",
    linkLabel: "Explore Daily Expense Tracking",
    anchor: "#daily-expenses",
    iconSrc: "/assets/calendar-icon.svg",
  },
  {
    title: "Budget Planning",
    description:
      "Set weekly or monthly spending budgets and follow your progress. See how recorded purchases affect the money you have left.",
    linkLabel: "Explore Budget Planning",
    anchor: "#budget",
    iconSrc: "/assets/monthly-budget-icon.svg",
  },
  {
    title: "Income and Expense Tracking",
    description:
      "Record money you receive and money you spend. Review income, expenses and transfers together in your transaction history.",
    linkLabel: "Explore Income and Expense Tracking",
    anchor: "#income",
    iconSrc: "/assets/double-arrow-icon.svg",
  },
  {
    title: "Offline Expense Tracking",
    description:
      "Add regular expenses even without an internet connection. Continue managing supported records and sync changes when you reconnect.",
    linkLabel: "Explore Offline Expense Tracking",
    anchor: "#offline",
    icon: WifiOff,
  },
  {
    title: "Expense Reports",
    description:
      "Review spending by category and over time. Use your financial dashboard and reports to understand where your money goes.",
    linkLabel: "Explore Expense Reports",
    anchor: "#understand-spending",
    iconSrc: "/assets/analytics-icon.svg",
  },
];

export const RECORD_OPTIONS: FeatureBlock[] = [
  {
    title: "Add Expenses Manually",
    description:
      "Enter the amount, select a category and save your purchase. Manual entry works well for cash payments and small expenses.",
  },
  {
    title: "Scan Receipts with AI",
    description:
      "Take a photo of the receipt and let ExpenseAll handle the details. Check the merchant, amount and category before saving your record.",
  },
  {
    title: "Record Expenses by Voice",
    description:
      "Specify what you spent and let the app create an entry. Review the suggested details and confirm the expense.",
  },
];

export const DAILY_OPTIONS: FeatureBlock[] = [
  {
    title: "Record Everyday Purchases",
    description:
      "Save food, transport, grocery and shopping expenses as they happen. Choose categories that help you recognize your spending later.",
  },
  {
    title: "Review Transaction History",
    description:
      "Look back at previous purchases and check the amount, date and details. Find out what you spent during the day.",
  },
  {
    title: "Check Your Balance",
    description:
      "See your recorded income, expenses and available balance on your dashboard. Understand your money without opening several separate records.",
  },
];

export const INCOME_BUDGET_STEPS: FeatureStep[] = [
  {
    title: "Track Income and Expenses",
    description:
      "Record salary payments, other income and daily purchases. Review your financial activity together to understand your available balance.",
  },
  {
    title: "Plan Weekly and Monthly Budgets",
    description:
      "Set a spending budget for a week or month. Choose an amount that fits your income and regular expenses.",
  },
  {
    title: "Follow Your Spending Progress",
    description:
      "Check how much of your budget you have used. Review the remaining amount before making more purchases during the period.",
  },
];

export const OFFLINE_STEPS: FeatureStep[] = [
  {
    title: "Track Expenses Offline",
    description:
      "Record regular purchases without an internet connection. Keep track of your daily spending when mobile data or WiFi is unavailable.",
  },
  {
    title: "Review Supported Records",
    description:
      "Access supported expense records while offline. Continue using the available expense management functions until your internet connection returns.",
  },
  {
    title: "Sync When Connected",
    description:
      "Reconnect to the internet to synchronize supported changes with your cloud records. Keep your latest entries available for future review.",
  },
];

export const SPENDING_CARDS: (FeatureStep & { icon: LucideIcon })[] = [
  {
    title: "View Your Financial Dashboard",
    description:
      "Check your recorded income, expenses and available balance at a glance.",
    icon: ChartPie,
  },
  {
    title: "Review Spending Categories",
    description:
      "See how much goes to food, transport, shopping and bills. Compare categories to understand your regular spending habits.",
    icon: Receipt,
  },
  {
    title: "Check Monthly Expense Reports",
    description:
      "Review recorded spending for a selected period. Look for changes in your expenses and use them when planning your budget.",
    icon: ChartColumn,
  },
];

export const HOW_IT_WORKS_STEPS: { step: string; title: string; description: string }[] = [
  {
    step: "Step 1",
    title: "Record Your Spending",
    description:
      "Add your purchases manually or use receipt scanning and voice entry. Check each transaction before saving it to your records.",
  },
  {
    step: "Step 2",
    title: "Follow Your Budget",
    description:
      "Set a weekly or monthly budget and record your spending. See how each purchase changes the amount you have left.",
  },
  {
    step: "Step 3",
    title: "Review Your Reports",
    description:
      "Open your dashboard and reports to check expenses, income and spending categories. Use the records to understand your habits.",
  },
];

export const FEATURE_FAQS: FeatureFAQItem[] = [
  {
    question: "What features does ExpenseAll offer?",
    answer:
      "ExpenseAll offers daily expense tracking, income records, AI receipt scanning, voice entry, weekly and monthly budgets, offline tracking and expense reports.",
  },
  {
    question: "Can I scan receipts to record expenses?",
    answer:
      "Yes. Take a photo of the receipt and review the details identified by AI. Confirm the information before saving the expense.",
  },
  {
    question: "Can I record expenses using my voice?",
    answer:
      "Yes. Describe a purchase and ExpenseAll prepares an entry for review. Voice recognition requires an internet connection.",
  },
  {
    question: "Does ExpenseAll work without internet?",
    answer:
      "Regular expense tracking supports offline use. AI receipt scanning, voice processing and cloud synchronization require an internet connection.",
  },
  {
    question: "Can I track income and expenses together?",
    answer:
      "Yes. Record income, expenses and transfers, then review your transactions and available balance from the financial dashboard.",
  },
  {
    question: "Can I set a monthly budget?",
    answer:
      "Yes. Set weekly or monthly spending budgets and follow how much of the planned amount you have used.",
  },
  {
    question: "How can I see where my money goes?",
    answer:
      "Open the dashboard and expense reports to review your transaction history, spending categories and financial summaries.",
  },
  {
    question: "Do I need to use AI to track expenses?",
    answer:
      "No. You can enter expenses manually. Receipt scanning and voice entry are additional ways to record purchases.",
  },
];

/** Headings, paragraphs, buttons and images on /features (supports *highlight*). */
export const FEATURES_TEXT = {
  heroTitleLine1: "Explore *ExpenseAll*",
  heroTitleLine2: "Expense Tracker App Features",
  heroText:
    "Explore ExpenseAll's expense tracker app features to find a way of managing money that works for you. Add purchases manually, scan receipts with AI or speak your expenses. You can also follow your budget and review where your money goes.",
  heroPrimaryButton: "Download Expense All",
  heroSecondaryButton: "Browse Features",
  gridTitleBefore: "Everything You Need to",
  gridTitleHighlight: "Track Expenses",
  gridSubtitle:
    "ExpenseAll offers personal expense-tracking features for recording purchases, organizing transactions, and understanding your spending.",
  recordTitle: "*Record* Expenses Your Way",
  recordIntro:
    "Different purchases call for different ways of recording them. ExpenseAll gives you three simple options for adding everyday expenses.",
  recordFooter:
    "Choose the method that suits you. All three methods help you keep your recorded spending together. Receipt scanning and voice recognition require an internet connection.",
  recordImage: "/assets/your-way.svg",
  dailyTitle: "Keep Daily Expenses *Organized*",
  dailyIntro:
    "A daily expense tracker helps you see how small purchases add up. ExpenseAll keeps your recorded transactions in one place.",
  dailyImage: "/assets/organized.svg",
  incomeTitle: "Manage *Income* & Plan Budgets",
  incomeIntro:
    "Your financial picture includes both the money you receive and the money you spend. ExpenseAll helps you manage both.",
  offlineTitle: "Track *Expense* Without Internet",
  offlineIntro:
    "You may lose your internet connection while travelling or shopping. ExpenseAll supports offline expense tracking for regular purchases.",
  panelIcon: "/assets/explore-icon.svg",
  spendingTitleBefore: "Understand Your",
  spendingTitleHighlight: "Spending",
  spendingSubtitle:
    "Saving an expense is useful. Knowing what your expenses mean can help you plan your money more carefully.",
  spendingFooter:
    "For example, your monthly report might show that food purchases cost more than you expected. You can use that information to plan next month's spending.",
  howTitle: "How *ExpenseAll* Features Work Together",
  howSubtitle: "You do not need to use every feature at once. Start with the tools that match your daily routine.",
  graphImage: "/assets/graph.svg",
  whyTitle: "Why Use *ExpenseAll?*",
  whyParagraphs: [
    "ExpenseAll brings several everyday money management tools together without making the process difficult.",
    "You can record purchases in different ways, review income and expenses, follow budgets and check spending reports. Offline expense tracking also helps when your internet connection is unavailable.",
    "The goal is simple: keep a clear record of your money so you can make better informed spending decisions.",
  ],
  faqTitleBefore: "Frequently Asked",
  faqTitleHighlight: "Questions",
  ctaTitle: "Start Tracking Expenses with *ExpenseAll*",
  ctaText:
    "Keep your expenses, income and budgets organized in one place. Choose how to record purchases and review your spending whenever you need to. Start with your next expense and build a simple habit of tracking your money.",
};
