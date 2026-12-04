import { ArrowLeftRight, RefreshCw, Receipt, Tags, Wallet } from "lucide-react";

// Text fields support *highlight* and **bold** (see components/RichText.tsx).

export const HOME_TRACK_DAILY = {
  title: "Track Your *Daily* Expenses .",
  subtitle: "ExpenseAll helps you keep a record of these purchases so you can understand where your money goes.",
  phoneImage: "/assets/phoneUpdated.svg",
  decorImage: "/assets/3d-shape.png",
  demoButtonLabel: "Watch Demo",
  demoVideoUrl: "/assets/expense-demo.mp4",
  demoThumbnail: "",
  leftFeatures: [
    { heading: "Total Balance", description: "Shows your complete financial overview, including available balance, total income, and total expenses in one place." },
    { heading: "Transaction History", description: "View your latest expenses, income, and transfers in one organized timeline. Search, review, and stay updated on every financial activity." },
    { heading: "Voice Expense Entry", description: 'Simply say: "Spent Rs. 500 on groceries today." The app understands your voice, extracts the details, and prepares the expense for quick confirmation.' },
  ],
  rightFeatures: [
    { heading: "Smart Budget Tracking", description: "Monitor your weekly and monthly budgets in real time. Keep spending under control with clear progress tracking and timely reminders." },
    { heading: "Scan Receipts with AI", description: "Capture any paper receipt using your camera. AI automatically extracts the merchant, amount, date, and category to create an expense entry in seconds." },
  ],
};

export const HOME_DAILY_INCOME = {
  title: "Track Daily *Income* and *Expenses* in One Place",
  intro: "**ExpenseAll** works as an **Income and Expense Tracker** so you can review both sides of your everyday finances.",
  image: "/assets/daily-income.svg",
  features: [
    { iconSrc: "/assets/record-income-icon.svg", icon: Wallet, heading: "Record Your Income", description: "Add salary payments or other money you receive. Keep your income records together with your regular expense entries." },
    { iconSrc: "/assets/record-expense-icon.svg", icon: Receipt, heading: "Record Your Expenses", description: 'Simply say, "Spent Rs. 500 on groceries today." The app understands your command, extracts the details, and prepares the transaction for confirmation.' },
    { iconSrc: "/assets/review-icon.svg", icon: ArrowLeftRight, heading: "Review Your Transfers", description: "See recorded transfers alongside your other transactions. Keep track of money movement without confusing it with everyday spending." },
  ],
};

export const HOME_AI = {
  title: "*Scan Receipts* and *Record Expenses* with AI",
  subtitle: "Let AI simplify expense tracking by instantly processing receipts and voice entries.",
  decorImage: "/assets/fluid.png",
  scannerTitle: "AI *Receipt Scanner*",
  scannerIntro: "ExpenseAll includes an AI Receipt Scanner that helps turn a receipt image into an expense record.",
  scannerImage: "/assets/scanner-image.svg",
  scannerSteps: [
    { title: "Capture Your Receipt", description: "Open the receipt scanner and take a clear picture. You can also select a receipt image from your phone." },
    { title: "Check the Details", description: "The app processes the image to identify information such as the store name, amount, date and expense category." },
    { title: "Save Your Expense", description: "Check the suggested information before saving it. Review any details that need correction to keep your records correct." },
  ],
  voiceTitle: "Record Expenses *Using Your Voice*",
  voiceParagraphs: [
    "Sometimes speaking is easier than typing. You can be carrying shopping bags or want to make a quick purchase.",
    "With **Voice Expense Entry**, you can describe a transaction in your own words.",
  ],
  voiceImage: "/assets/record-expense.svg",
  voiceSteps: [
    { title: "Say What You Spent", description: 'For example, say "Spent 500 rupees on groceries today." The app processes your voice and prepares the expense information.' },
    { title: "Check the Expense Details", description: "Review the suggested amount and category. Make sure the information matches what you said before saving it." },
    { title: "Save Your Transaction", description: "Confirm the expense and keep it with your other financial records. You can return to it later through your transaction history." },
  ],
};

export const HOME_IN_ACTION = {
  title: "See *ExpenseAll* in Action",
  subtitle: "Experience a smarter, simpler way to manage your money, available on both iOS and Android.",
  videos: [
    { label: "iOS", src: "/videos/expense-all-ios.mp4", thumbnail: "" },
    { label: "Android", src: "/videos/expense-all-android.mp4", thumbnail: "" },
  ],
};

export const HOME_BUDGET = {
  title: "Plan Weekly and Monthly *Budgets*",
  intro: "Tracking expenses shows where your money went. A budget helps you decide how much you want to spend before the month is over. ExpenseAll combines expense records with **Budget Planning** so you can follow your spending more easily.",
  image: "/assets/budget.svg",
  features: [
    { iconSrc: "/assets/spending-icon.svg", heading: "Set Your Spending Budget", description: "Create a budget for a week or month. Choose an amount that makes sense for your income and regular expenses." },
    { iconSrc: "/assets/progress-icon.svg", heading: "Follow Your Budget Progress", description: "Check how much of your planned budget you have used. See how your recorded purchases affect the amount left." },
    { iconSrc: "/assets/spending-habits.svg", heading: "Review Your Spending Habits", description: "Look at your spending over time. Find categories where you may need to make changes in the next budget." },
  ],
};

export const HOME_OFFLINE = {
  title: "Record Expenses *Offline*",
  intro: "You may not always have a working internet connection. That should not stop you from writing down a purchase. ExpenseAll supports **Offline Expense Tracking** for regular expense management.",
  image: "/assets/offline-phone.svg",
  decorImage: "/assets/offline-side.svg",
  features: [
    { iconSrc: "/assets/expense-offline-icon.svg", heading: "Add Expenses Offline", description: "Record purchases even when your phone is not connected to the internet. Keep track of spending during travel or in the event of network problems." },
    { iconSrc: "/assets/review-record-icon.svg", heading: "Review Your Records", description: "Access supported expense management features while offline. Continue recording daily transactions when a connection is unavailable." },
    { iconSrc: "/assets/sync-icon.svg", heading: "Sync When Connected", description: "When your internet connection returns, supported changes can sync with your cloud records." },
  ],
};

export const HOME_REPORTS = {
  titleLine: "Understand Your Spending with",
  titleHighlight: "Expense Reports",
  intro: "Saving transactions is useful. Understanding what those transactions mean is even more helpful. ExpenseAll provides a financial dashboard and **Expense Reports** to help you review your spending.",
  image: "/assets/expense-report.svg",
  features: [
    { iconSrc: "/assets/record-income-icon.svg", icon: Wallet, heading: "View Your Balance", description: "See your total income, total expenses and available balance together." },
    { iconSrc: "/assets/record-expense-icon.svg", icon: Tags, heading: "Review Spending Categories", description: "Check the areas where you spend money. Compare everyday costs such as groceries, transport, shopping and bills." },
    { iconSrc: "/assets/review-icon.svg", icon: RefreshCw, heading: "Check Monthly Reports", description: "Review your spending over a selected period. Use the information to understand your habits and plan the next month." },
  ],
};

export const HOME_PRICING = {
  title: "Honest and Thoughtful *Pricing*",
  subtitle: "Pay only for what you need, with no surprises.",
  decorImage: "/assets/pricing.png",
  freeTitle: "Try Smart ExpenseAll For *Free*",
  freeDescription: "Discover a smarter way to manage your money. Track expenses, set budgets, explore AI-powered features with a free trial.",
  ctaLabel: "Get Started",
  ctaUrl: "",
  previewImage: "/assets/Drawer.png",
  yearlyPrice: "$49.99",
  monthlyPrice: "$5.99",
  yearlyBilling: "Billed annually",
  monthlyBilling: "Billed monthly",
  saveText: "(Save 17%)",
  monthlyLabel: "Monthly",
  yearlyLabel: "Yearly",
  noteTitle: "No ads. No hidden fees.",
  noteText: "Enjoy a distraction-free experience with full access to AI-powered expense tracking, smart budgeting, cloud sync, premium analytics, and intelligent insights.",
};

export const HOME_TESTIMONIALS = {
  title: "*Trusted by People* Who Value Every Rupee",
  subtitle: "Built to make everyday money management simpler, faster, and more intuitive.",
  testimonials: [
    { name: "Jessica John", platform: "iOS App Store", review: "The easiest expense tracker I've ever used. The AI receipt scanner saves me so much time, and the budgeting tools help me stay on track every month. Everything feels simple and intuitive." },
    { name: "Clément", platform: "Google Play Store", review: "The interface feels polished, the performance is smooth, and the insights help me make better financial decisions every month." },
    { name: "FortierP", platform: "Google Play Store", review: "Smart, secure, and beautifully designed. The insights and spending reports have completely changed the way I manage my money. Highly recommended for anyone serious about budgeting." },
    { name: "Theodore", platform: "iOS App Store", review: "I love how it combines budgeting, bill reminders, multiple accounts, and AI automation in one beautifully designed app. It keeps my finances organized without any hassle." },
    { name: "Maya", platform: "iOS App Store", review: "I can record expenses using my voice while driving or shopping. The app is fast, accurate, and works even when I'm offline." },
    { name: "Luke ", platform: "iOS App Store", review: "The interface is modern, clean, and intuitive. I was able to start tracking my finances within minutes." },
  ],
};

export const HOME_FAQ_HEADER = {
  title: "Frequently Asked *Questions*",
  subtitle: "Find answers to your questions right here, and don't hesitate to Contact us if you couldn't find what you're looking for.",
  buttonLabel: "Contact us",
  buttonUrl: "/contact-us",
};

export const HOME_CTA = {
  title: "Start Tracking with *ExpenseAll*?",
  text: "Use ExpenseAll to record expenses, manage budgets and review your money in one place. Choose manual entry, receipt scanning or voice input to add purchases in the way that suits you.",
  decorImage: "/assets/finance.png",
};
