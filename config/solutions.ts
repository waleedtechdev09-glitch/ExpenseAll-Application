import type { FeatureFAQItem } from "@/config/features";

export interface SolutionCard {
  title: string;
  description: string;
  iconSrc?: string;
}

export interface SolutionItem {
  title: string;
  description: string;
  iconSrc?: string;
}

export const SOLUTION_TRACK_CARDS: SolutionCard[] = [
  {
    title: "Track Daily Expenses",
    description:
      "Record everyday purchases and keep your spending history organised for easy review.",
  },
  {
    title: "Manage Income and Spending",
    description:
      "Add your salary and other income alongside your regular expenses and transfers.",
  },
  {
    title: "Understand Your Spending Habits",
    description:
      "Review your spending categories and see which areas use most of your money.",
  },
];

export const STUDENT_PANEL = {
  titleBefore: "Student",
  titleHighlight: "Expense Tracker:",
  titleAfter: "Manage Your Pocket Money",
  paragraphs: [
    "Students often have to manage their money with a limited allowance. Food, transport, books and study supplies can use up that money quickly.",
    "ExpenseAll helps students record these purchases and follow their spending. Set a weekly or monthly budget and check how much you have used. This makes it easier to plan your allowance and manage everyday costs.",
  ],
  items: [
    {
      title: "Track Your Pocket Money",
      description:
        "Record the money you receive and the purchases you make during the month.",
    },
    {
      title: "Manage Study Expenses",
      description:
        "Keep track of books, stationery, transport and other education-related costs.",
    },
    {
      title: "Plan Your Student Budget",
      description:
        "Set spending limits and review your expenses to better manage your allowance.",
    },
  ] as SolutionItem[],
};

export const HOUSEHOLD_PANEL = {
  titleBefore: "Household",
  titleHighlight: "Budget Tracker:",
  titleAfter: "Manage Your Home Expenses",
  paragraphs: [
    "Household spending includes groceries, electricity bills, internet and many other regular purchases. When these costs are not recorded, it becomes difficult to understand your monthly household budget.",
    "ExpenseAll helps you record household purchases and review your spending in one place. Keep track of everyday costs and compare them with your planned budget.",
  ],
  items: [
    {
      title: "Track Grocery Expenses",
      description:
        "Record food shopping and other household purchases to understand your regular costs.",
    },
    {
      title: "Manage Monthly Bills",
      description:
        "Keep a record of electricity, gas, internet and other household payments.",
    },
    {
      title: "Review Home Spending",
      description:
        "Check your recorded expenses and see how much you spend on different needs.",
    },
  ] as SolutionItem[],
};

export const PAKISTAN_TODAY = [
  { label: "Groceries", amount: "Rs. 2,450" },
  { label: "Fuel", amount: "Rs. 1,500" },
  { label: "Mobile top-up", amount: "Rs. 300" },
];

export const PAKISTAN_TOTAL = "Rs. 4,250";

export const BUDGET_ITEMS: SolutionItem[] = [
  {
    title: "Set Your Spending Budget",
    description:
      "Create a budget for a week or month. Choose an amount that makes sense for your income and regular expenses.",
    iconSrc: "/assets/spending-icon.svg",
  },
  {
    title: "Follow Your Budget Progress",
    description:
      "Check how much of your planned budget you have used. See how your recorded purchases affect the amount left.",
    iconSrc: "/assets/progress-icon.svg",
  },
  {
    title: "Review Your Spending Habits",
    description:
      "Look at your spending over time. Find categories where you may need to make changes in the next budget.",
    iconSrc: "/assets/spending-habits.svg",
  },
];

export const RECORD_ITEMS: SolutionItem[] = [
  {
    title: "Scan Receipts with AI",
    description:
      "Take a picture of your receipt or select an image from your phone. ExpenseAll identifies available details such as the merchant, amount, date and category. Review the suggested information before saving your expense.",
  },
  {
    title: "Add Expenses Using Your Voice",
    description:
      "Say what you purchased and how much you spent. For example, say “Spent 500 rupees on groceries today.” Check the suggested details and verify the transaction.",
  },
];

export const START_STEPS = [
  {
    step: "Step 1",
    title: "Download the App",
    description:
      "Install ExpenseAll on your phone and open your account to start tracking your money.",
  },
  {
    step: "Step 2",
    title: "Record Your Transactions",
    description:
      "Add your income and expenses manually, through voice entry or by scanning receipts.",
  },
  {
    step: "Step 3",
    title: "Review Your Spending",
    description:
      "Check your transaction history, budget progress and expense reports to understand your finances.",
  },
];

// Answers for questions 1-7 are drafted to match the product copy; the
// screenshot only showed the questions. Review before publishing.
export const SOLUTION_FAQS: FeatureFAQItem[] = [
  {
    question: "What is a personal expense tracker?",
    answer:
      "A personal expense tracker helps you record purchases, income and bills so you can see where your money goes and plan future spending.",
  },
  {
    question: "Can students use ExpenseAll to manage their budget?",
    answer:
      "Yes. Students can record allowances and everyday purchases, set a weekly or monthly budget and follow how much they have used.",
  },
  {
    question: "Can I use ExpenseAll to track household expenses?",
    answer:
      "Yes. Record groceries, bills and other household purchases, then compare them with your planned budget.",
  },
  {
    question: "Can I track expenses in Pakistani rupees?",
    answer:
      "Yes. You can record income and expenses using rupee amounts, such as Rs. 500 for groceries or Rs. 2,000 for a monthly utility payment.",
  },
  {
    question: "Can I record expenses without internet?",
    answer:
      "Yes. Regular expenses can be recorded offline. An internet connection is needed for AI receipt scanning, voice processing and cloud synchronisation.",
  },
  {
    question: "Can I track income and expenses together?",
    answer:
      "Yes. Record your salary, other income and expenses in one place and review your available balance.",
  },
  {
    question: "Can I scan receipts with ExpenseAll?",
    answer:
      "Yes. Take a photo of a receipt and review the details identified by AI before you save the expense.",
  },
];

/** Headings, paragraphs and images on /solutions (supports *highlight*). */
export const SOLUTIONS_TEXT = {
  heroTitle: "Personal *Expense Tracker* for Daily and Household Budget Management",
  heroParagraphs: [
    "Keep track of your money with ExpenseAll. Record daily expenses, manage income and plan your budget in one simple app. Whether you are a student, overseeing personal spending or looking after household costs, ExpenseAll helps you organise your finances.",
    "Record purchases manually, scan receipts with AI or use voice entry. You can also manage expenses offline and review your spending history whenever you need it.",
  ],
  heroImage: "/assets/solution-mockup.svg",
  introTitle: "Personal Expense Tracker : Keep Your *Money Organized*",
  introParagraphs: [
    "Small purchases can take a big part of your monthly income. Food, shopping, transport and bills all add up. Without proper records, it can be difficult to remember where your money went.",
    "ExpenseAll works as a personal expense tracker that helps you record income and spending in one place. Review your transactions and check your spending categories to understand your daily financial activity.",
  ],
  pakistanTitle: "*Expense Tracker* in Pakistan: Track Every Rupee",
  pakistanParagraphs: [
    "From grocery shopping and fuel to mobile top-ups and electricity bills, everyday expenses can add up quickly in Pakistan. Keeping a record of these purchases helps you understand where your money goes.",
    "ExpenseAll lets you record income and expenses using rupee amounts. For example, you can record Rs. 500 for groceries or Rs. 2,000 for a monthly utility payment. Review your transactions and plan your spending according to your needs.",
  ],
  pakistanImage: "/assets/today-expense.svg",
  pakistanCards: SOLUTION_TRACK_CARDS,
  budgetTitle: "Plan Weekly and Monthly *Budgets*",
  budgetText:
    "Tracking expenses shows where your money went. A budget helps you decide how much you want to spend before the month is over. ExpenseAll combines expense records with Budget Planning so you can follow your spending more easily.",
  budgetImage: "/assets/budget-phone.svg",
  recordTitle: "Record Expenses with AI Receipt *Scanning and Voice Entry*",
  recordText: "Entering every purchase by hand can take time. ExpenseAll offers additional ways to record your expenses.",
  recordImage: "/assets/scanning.svg",
  offlineTitle: "Track Expenses Without an *Internet Connection*",
  offlineParagraphs: [
    "You may not always have internet access when making a purchase. ExpenseAll supports offline expense recording so you can continue managing regular expenses without an active connection.",
    "When your internet connection returns, supported changes can sync with your cloud records. AI recognition and cloud synchronisation require an internet connection.",
  ],
  offlineImage: "/assets/internet.svg",
  startTitle: "How to Start Tracking Expenses with *ExpenseAll*",
  startSubtitle: "Getting started is simple. Follow these steps to organise your financial records.",
  faqTitleBefore: "Frequently Asked",
  faqTitleHighlight: "Questions",
  ctaTitle: "Start Managing Your Money with *ExpenseAll*",
  ctaText:
    "Take a clearer look at your daily spending and monthly budget. Record income, organise purchases and review your expenses in one place. Download ExpenseAll and make everyday expense tracking easier.",
};
