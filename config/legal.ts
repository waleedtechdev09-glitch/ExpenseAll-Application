// Legal pages. Section `content` is Markdown:
//   ## Heading      -> white sub-heading      ### Heading -> cyan sub-heading
//   - item          -> bullet list            > text      -> highlighted note
//   [text](mailto:…) or (https://…) -> link

export interface LegalSection {
  id: string;
  title: string;
  content: string;
}

export interface LegalPageContent {
  title: string;
  intro: string;
  effectiveDate: string;
  sections: LegalSection[];
}

const CONTACT_MD = `Questions about your data?

Have questions about how we collect, use, or protect your personal information? Our team is here to help. Reach out to us, and we'll respond as soon as possible.

Email: [info@elexoft.com](mailto:info@elexoft.com)`;

export const PRIVACY_POLICY: LegalPageContent = {
  title: "Privacy Policy",
  intro:
    'Elexoft ("we," "our," or "us") values your privacy. This Privacy Policy explains how Smart ExpenseAll collects, uses, stores, and protects your information when you use our mobile application. By using Smart ExpenseAll, you agree to the collection and use of information in accordance with this Privacy Policy.',
  effectiveDate: "Effective as of: June 2, 2026",
  sections: [
    {
      id: "information",
      title: "Information We Collect",
      content: `### Account Information

When you create an account, we collect your full name and email address. Authentication credentials are managed through:

- Email and password
- Google Sign-In
- Sign in with Apple

Authentication is securely managed using Supabase Authentication.

### Financial Information

- Expense records
- Income records
- Categories
- Budgets
- Bills
- Notes
- Receipt images

This information is securely stored in our cloud database.

### Voice Input

If you choose to use voice input, the application accesses your device's microphone to capture your spoken expense or income details. The recorded voice is processed to convert speech into text and generate a structured entry using AI-powered processing.

> Note🎙This processing may involve securely transmitting the audio or transcribed content to OpenAI for the purpose of interpreting and organizing the information you provide. Voice input is only used when you explicitly initiate this feature.

### Receipt Scanning

If you choose to scan a receipt, you may:

- Capture a receipt using your device's camera
- Select an existing receipt image from your photo library

Receipt images are processed using AI-powered services to extract expense information and generate a structured record for your review before it is saved.`,
    },
    {
      id: "usage",
      title: "How We Use Your Information",
      content: `- Create and manage your account
- Authenticate your identity
- Synchronize data across your devices
- Store expenses, budgets and notes
- Convert voice input into structured records
- Extract expense information from receipt images
- Improve application reliability
- Respond to customer support requests`,
    },
    {
      id: "permissions",
      title: "Permissions We Request",
      content: `### Camera

Used to capture receipt images for expense recording.

### Microphone

Used only when you choose voice input to record spoken expense or income information.

### Speech Recognition

Used to convert your speech into text for creating financial records.

### Photo Library

Used to allow you to select receipt images stored on your device.

### Internet Access

Required to authenticate users, synchronize data with Supabase, and process AI-powered voice and receipt recognition.

### Biometric Authentication

If enabled by you, Smart Expense Tracker can use your device's biometric authentication to unlock the application securely.

Your biometric information is never collected, stored, or transmitted by Elexoft. Authentication is performed entirely by your device's operating system.`,
    },
    {
      id: "services",
      title: "Third-Party Services",
      content: `We use trusted third-party services to provide essential functionality.

### Supabase

Provides user authentication, secure cloud database, and encrypted data storage. Your account information and financial records are securely stored using Supabase infrastructure.

### OpenAI

When you use voice input or receipt scanning, your audio, transcribed text, or receipt image may be securely processed by OpenAI solely to generate structured expense information. This data is never used for advertising or marketing purposes.

### Google Sign-In

If you choose Google Sign-In, Google securely authenticates your identity and provides basic account information such as your name and email address.

### Sign in with Apple

If you choose Sign in with Apple, Apple securely authenticates your identity and may provide your name and email address depending on your Apple account settings.`,
    },
    {
      id: "storage",
      title: "Data Storage",
      content:
        "Your account information and financial records are securely stored using Supabase cloud services. We take reasonable administrative, technical, and organizational measures to protect your information from unauthorized access, disclosure, alteration, or destruction. However, no method of electronic storage or internet transmission can be guaranteed to be completely secure.",
    },
    {
      id: "retention",
      title: "Data Retention",
      content:
        "We retain your information for as long as your account remains active or as needed to provide the application's services. If you delete your account, your personal information and associated financial records will be removed in accordance with our data deletion processes, except where retention is required by applicable law.",
    },
    {
      id: "rights",
      title: "Your Rights",
      content: `- You may
- Access your information
- Update profile information
- Modify financial records
- Delete expenses and receipts
- Delete your account`,
    },
    {
      id: "children",
      title: "Children's Privacy",
      content:
        "Smart Expense Tracker is not specifically directed toward children. We do not knowingly collect personal information from children in violation of applicable laws. If we become aware that personal information has been collected from a child where prohibited, we will take appropriate steps to delete it.",
    },
    {
      id: "ads",
      title: "Advertising, Analytics & Purchases",
      content: `- No advertisements
- No analytics or ad tracking
- No subscriptions or in-app purchases`,
    },
    {
      id: "changes",
      title: "Policy Changes",
      content:
        "We may update this Privacy Policy from time to time. Any updates will be posted within the application or on our official website, and the revised Effective Date will reflect the latest version.",
    },
    {
      id: "contact",
      title: "Contact Information",
      content: `${CONTACT_MD}

By using Smart ExpenseAll, you acknowledge that you have read and understood this Privacy Policy.`,
    },
  ],
};

export const TERMS_CONDITIONS: LegalPageContent = {
  title: "Terms & Conditions",
  intro:
    "Please read these Terms & Conditions carefully before using the ExpenseAll application. By accessing or using our services, you agree to be bound by these terms.",
  effectiveDate: "Effective as of: June 2, 2026",
  sections: [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      content:
        "By accessing or using the ExpenseAll application, you acknowledge that you have read, understood, and agreed to these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using the service.",
    },
    {
      id: "eula",
      title: "End User License Agreement (EULA)",
      content: `ExpenseAll is licensed to you, not sold. By downloading or using the app, you agree to this agreement. If Elexoft provides a separate custom agreement, that one applies instead. Elexoft (“Licensor”) keeps all rights not expressly granted to you.

## Scope of License

Elexoft grants you a limited, non-transferable license to use ExpenseAll on Apple devices you own or control, as permitted by the App Store usage rules. This covers any updates, content, or services within the app unless they come with a separate agreement. You may not:

- Make the app available over a network for simultaneous use by multiple devices.
- Transfer, redistribute, or sublicense the app. If you sell your device, you must remove the app first.
- Copy, modify, reverse-engineer, or extract the source code of the app, or create derivative works, except where the law or open-source terms allow it.

## Consent to Use of Data

Elexoft may collect technical information about your device and software to provide updates, support, and services. This data is used in a form that does not personally identify you, and may help improve our products.

## Termination

This agreement lasts until you or Elexoft ends it. It ends automatically if you breach any of its terms.

## External Services

The app may link to services or websites from Elexoft or third parties. You use them at your own risk, and Elexoft is not responsible for their content or accuracy. Information shown in the app, including financial, medical, or location data, is for general purposes only and not guaranteed. You must not use these services to harass, abuse, threaten, or defame anyone, or to break the law. Services may be changed, suspended, or restricted at any time without notice, and you are responsible for following your local laws.

## Disclaimer of Warranty

To the fullest extent allowed by law, the app and its services are provided “as is” and “as available,” without warranties of any kind, express, implied, or statutory. You bear the cost of any servicing or repair if the app proves defective. Some regions do not allow these exclusions, so they may not apply to you.

## Limitation of Liability

To the extent allowed by law, Elexoft is not liable for personal injury or for incidental, special, indirect, or consequential damages, including loss of profits or data, arising from your use of or inability to use the app. Our total liability to you will not exceed fifty dollars ($50.00). Some regions do not allow these limits, so they may not apply to you.

## Export Compliance

You may not export or re-export the app except as permitted by U.S. law and the laws of the country where you obtained it. You confirm you are not in a U.S.-embargoed country or on any U.S. restricted-party list, and will not use the app for purposes prohibited by U.S. law, including weapons development.

## U.S. Government Users

The app and its documentation are “Commercial Items” under U.S. federal regulations, and U.S. Government users receive only the rights granted to all other users.

## Governing Law

This agreement is governed by the laws of the State of California, and disputes will be handled by the courts in Santa Clara County, California. Residents of the European Union, Switzerland, Norway, or Iceland are governed by the laws and courts of their place of residence. The UN Convention on the International Sale of Goods does not apply.`,
    },
    {
      id: "accounts",
      title: "User Accounts",
      content:
        "To access certain features, you may be required to create an account. You are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account.",
    },
    {
      id: "acceptable",
      title: "Acceptable Use",
      content: `- You agree to use the application only for lawful purposes. You must not:
- Violate applicable laws or regulations.
- Attempt unauthorized access to our systems.
- Distribute harmful software or malicious code.
- Interfere with the normal operation of the platform.
- Misuse or abuse any features or services.`,
    },
    {
      id: "responsibilities",
      title: "User Responsibilities",
      content:
        "You are responsible for ensuring that the information you provide is accurate and up to date. You agree to use the application responsibly and protect your account credentials from unauthorized access.",
    },
    {
      id: "property",
      title: "Intellectual Property",
      content:
        "All content, software, branding, logos, graphics, and features available within the ExpenseAll application are the property of Elexoft or its licensors and are protected by applicable intellectual property laws.",
    },
    {
      id: "payments",
      title: "Payments & Subscriptions",
      content:
        "If you subscribe to a paid plan, you agree to pay all applicable fees. Subscription charges, renewals, cancellations, and refunds will be handled according to the selected subscription plan.",
    },
    {
      id: "liability",
      title: "Limitation of Liability",
      content:
        "While we strive to provide a reliable and secure service, Elexoft shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the application.",
    },
    {
      id: "termination",
      title: "Termination",
      content:
        "We reserve the right to suspend or terminate your account if you violate these Terms & Conditions or misuse the application.",
    },
    {
      id: "changes",
      title: "Changes to These Terms",
      content:
        "We may update these Terms & Conditions from time to time. Any changes will become effective upon publication on this page. Continued use of the application constitutes acceptance of the updated terms.",
    },
    {
      id: "contact",
      title: "Contact Information",
      content: CONTACT_MD,
    },
  ],
};
