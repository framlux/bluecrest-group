import { PAYMENT_HUB_PATH, CONTACT_FORM_ID } from "@/lib/cta";

/**
 * Payment Management pages, copy from Josh's page pack (hub-page.md and
 * stripe-account-closed-page.md, Dec 2026), used as written.
 */

export const HUB_PATH = PAYMENT_HUB_PATH;
export const STRIPE_PATH = `${PAYMENT_HUB_PATH}/stripe-account-closed`;
export const BOOKKEEPING_PATH = "/services/bookkeeping-and-reconciliation";
export const FORM_HASH = `#${CONTACT_FORM_ID}`;

/** Inline text: plain, bold, or a link. */
export type Inline = string | { bold: string } | { text: string; href: string };
/** One paragraph. */
export type Rich = Inline[];

export interface Faq {
  question: string;
  /** One or more paragraphs. */
  answer: Rich[];
}

export interface FaqGroup {
  /** Visible group label (hub page only). */
  label?: string;
  items: Faq[];
}

export function plainText(paragraphs: Rich[]): string {
  return paragraphs
    .map((p) => p.map((part) => (typeof part === "string" ? part : "bold" in part ? part.bold : part.text)).join(""))
    .join(" ");
}

/** Schema items with the same text as the visible answers. */
export function faqSchemaItems(groups: FaqGroup[]): { question: string; answer: string }[] {
  return groups.flatMap((g) => g.items.map((f) => ({ question: f.question, answer: plainText(f.answer) })));
}

const HELPS = { bold: "How BlueCrest helps:" };

export const hubPage = {
  path: HUB_PATH,
  title: "Credit Card Processing & Merchant Account Management",
  description:
    "BlueCrest Group provides payment management for growing businesses: a payment health audit, merchant account placement and stabilization, and ongoing payment oversight inside your monthly controller report.",
  h1: "Credit Card Processing & Merchant Account Management",
  breadcrumb: "Payment Management",
  updatedAt: "2026-12-08",
};

export const stripePage = {
  path: STRIPE_PATH,
  title: "Stripe Account Closed? What to Do Next",
  description:
    "If Stripe closed or restricted your account, BlueCrest Group explains why it happens, what to do in the first 48 hours, what not to do, and how a dedicated merchant account with backup accounts and monitoring prevents a repeat.",
  h1: "Stripe Account Closed? What to Do Next",
  breadcrumb: "Stripe Account Closed",
  updatedAt: "2026-12-08",
};

export const hubFaqs: FaqGroup[] = [
  {
    label: "If your account is closed, held, or at risk",
    items: [
      {
        question: "Can BlueCrest help if my Stripe account was closed?",
        answer: [[
          "Yes. A closed aggregator account is one of the most common reasons businesses start this work. BlueCrest reviews what triggered the closure. BlueCrest then rebuilds the underwriting file and fixes the website compliance items. BlueCrest places a dedicated MID and sets up backup MIDs, so the business has a portfolio of accounts, not one account. With routing and health monitoring in place, the same failure does not repeat. See the page on ",
          { text: "what to do when a Stripe account is closed", href: STRIPE_PATH },
          " for the first steps to take.",
        ]],
      },
      {
        question: "What happens to my business if my merchant account is shut down?",
        answer: [[
          "Sales stop the same day. If one account is the only way the business takes card payments, a closure means no card revenue until a replacement account is live. Money already processed can be held while the processor reviews the account. Subscription rebills fail, so recurring revenue is lost on top of new sales. ",
          HELPS,
          " BlueCrest builds a portfolio of accounts instead of one. With backup MIDs already in place and routing watching every account, volume moves to a healthy account and the business keeps taking payments.",
        ]],
      },
      {
        question: "How do I know if my account is at risk of being shut down?",
        answer: [[
          "Most closures give warnings first, but they are easy to miss in a monthly statement. The warning signs are a rising chargeback ratio, an authorization rate sliding over days, a sudden spike in volume, and reserves or holds appearing without explanation. ",
          HELPS,
          " BlueCrest's platform scores every account from 0 to 100 and updates that score continuously. It projects where the score is heading and flags when an account is likely to cross a warning threshold, so the problem is visible while there is still time to act on it.",
        ]],
      },
      {
        question: "Can a merchant account shutdown be prevented?",
        answer: [
          [
            "Many can, because most shutdowns build up over time rather than arriving without cause. No one can promise an account will never be closed, but most closures are the end of a slide that was visible weeks earlier.",
          ],
          [
            HELPS,
            " Continuous monitoring catches the account drifting toward a network threshold. Traffic is moved away from an at-risk account before the limit is breached. Chargebacks, volume spikes, and compliance problems get fixed while they are still small. And if a closure happens anyway, the business already has other accounts live.",
          ],
        ],
      },
      {
        question: "If my account is closed, how quickly can I take payments again?",
        answer: [[
          "It depends on the situation, and any firm that promises a fixed timeline before seeing yours is guessing. The work starts with stabilizing: what triggered the closure, how much money is held, and the soundest route back to taking payments. ",
          HELPS,
          " Businesses that already run on a BlueCrest portfolio have the shortest road back, because volume switches to an account that is already live instead of starting an application from zero. That difference is the reason BlueCrest sets the portfolio up before there is a problem, not after.",
        ]],
      },
      {
        question: "What happens to my money if my processor closes my account?",
        answer: [[
          "Processors commonly hold funds after a closure while they cover possible refunds and chargebacks, and the release terms are in the notices they send. The money is rarely gone, but it can be out of reach for a period, which is a cash flow problem even for a healthy business. ",
          HELPS,
          " BlueCrest tracks reserves held and released inside the monthly reporting, so held money is planned for in the cash forecast instead of arriving as a surprise. And because the portfolio keeps other accounts taking payments, one account's held funds do not stop the business earning.",
        ]],
      },
    ],
  },
  {
    label: "About the service",
    items: [
      {
        question: "What is payment management?",
        answer: [[
          "Payment management is the ongoing oversight of how a business accepts card payments. It covers the cost of processing and the health of the merchant accounts. It also covers chargeback and reserve levels, and whether payouts match the books. At BlueCrest Group it is delivered in three layers. The layers are a one-time Payment Health Audit, a Stabilization & Placement project when the accounts need fixing, and Ongoing Payment Oversight inside the monthly controller report.",
        ]],
      },
      {
        question: "What is a MID and why does MID health matter?",
        answer: [[
          "A MID is a merchant identification number. It is the identity a processor and its bank use to track one merchant account. MID health is the overall condition of that account. It includes the account's chargeback ratio, its transaction patterns, and how well it follows the processor's rules. A MID in poor health can lead to reserves, higher fees, or a closed account, often with little warning. BlueCrest's platform gives each MID a health score from 0 to 100, so its condition can be read at a glance.",
        ]],
      },
      {
        question: "How is a dedicated MID different from a Stripe or Square account?",
        answer: [[
          "Stripe and Square are aggregators. Many businesses process under the aggregator's own master account, rather than holding an account of their own. Aggregation allows fast signup. But the business has no individual underwriting file, and its account can be reviewed or closed at any time. A dedicated MID is underwritten for one business. It has its own file, its own terms, and a clearer process when questions arise.",
        ]],
      },
      {
        question: "What does the Payment Health Audit include?",
        answer: [[
          "The audit reviews your processing statements. It calculates your effective rate and identifies your reserve exposure. It measures your chargeback ratio against the thresholds Visa and Mastercard use for their monitoring programs. The audit ends with clear findings and recommended next steps.",
        ]],
      },
      {
        question: "What does merchant account management cost?",
        answer: [[
          "Cost depends on the scope of the work. An audit for a single account with clean statements is a smaller project. Stabilization for a business with held funds, multiple entities, or a closed account is a larger one. BlueCrest scopes each engagement individually and quotes the price on a short scoping call.",
        ]],
      },
      {
        question: "Do I have to change processors to work with BlueCrest on payments?",
        answer: [[
          "No. The Payment Health Audit works on your current statements, wherever you process today. If the audit shows your current account is healthy and fairly priced, the recommendation may be to keep it. You would then add ongoing oversight. Placement work only happens when the audit or a closure shows the current setup is the problem.",
        ]],
      },
    ],
  },
];

export const stripeFaqs: FaqGroup[] = [
  {
    items: [
      {
        question: "Why did Stripe close my account without warning?",
        answer: [[
          "Stripe approves accounts automatically at signup and reviews them later, as volume and history develop. A review can be triggered by a restricted category, a volume spike, or a rising dispute rate. The closure notice can feel sudden, even though it follows signals Stripe tracked over time. Your notice and dashboard messages are the best record of the stated reason. That is why saving them in the first 48 hours matters.",
        ]],
      },
      {
        question: "Will I get the money Stripe is holding back?",
        answer: [[
          "In most cases, held funds are released after the review or reserve period ends. Chargebacks, refunds, or fees that arrive during that period are taken out first. Where Stripe states a hold period, it is commonly 90 to 120 days. The exact timing depends on your account and the conditions in your notices. So plan your cash flow on the stated dates, not on an earlier assumption.",
        ]],
      },
      {
        question: "Can I just open a new Stripe account?",
        answer: [[
          "Opening a new account under another name or another EIN is the most common mistake after a closure. Stripe matches owners, websites, bank accounts, and other signals. A disguised account is usually closed as well. It can also damage a later application for a dedicated merchant account. Honesty about the closure is part of the underwriting file there.",
        ]],
      },
      {
        question: "How long does it take to get a dedicated merchant account?",
        answer: [[
          "Timing depends on the completeness of the underwriting file and the bank's review. A business with its documents ready at the start moves faster. That means formation documents, bank statements, processing history, and a compliant website. BlueCrest scopes the placement on a call, including what is missing from the file, before the application goes in.",
        ]],
      },
      {
        question: "What does BlueCrest charge for this work?",
        answer: [[
          "Cost depends on the scope of the work. A closure with clean records and a ready website is a smaller project. A closure involving held funds, high chargebacks, or multiple entities is a larger one. BlueCrest scopes each engagement individually and quotes the price on a short scoping call.",
        ]],
      },
      {
        question: "Should I appeal the Stripe closure or move on?",
        answer: [[
          "Both, in the right order. Preserve your records and file a documented appeal if Stripe offers one. A successful appeal can restore the account and speed up the release of funds. At the same time, start the dedicated account placement. Even a successful appeal returns you to an aggregator account that can be reviewed again.",
        ]],
      },
    ],
  },
];

/** The Service block from the pack's schema.md, with the URL in the site's no-trailing-slash form. */
export function hubServiceSchema(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Credit Card Processing & Merchant Account Management",
    serviceType: "Payment Management",
    url,
    description:
      "Payment management for growing businesses: a one-time Payment Health Audit of processing statements, effective rate, reserve exposure, and chargeback ratio; Stabilization & Placement of a dedicated merchant account with backup MIDs, a small portfolio of accounts, and MID routing and health monitoring; and Ongoing Payment Oversight inside the monthly controller report.",
    provider: {
      "@type": "ProfessionalService",
      name: "BlueCrest Group",
      url: "https://bluecrest-group.com/",
      telephone: "+1-949-438-3418",
      foundingDate: "2025-07",
      founder: { "@type": "Person", name: "Josh Miller", jobTitle: "Principal" },
      address: { "@type": "PostalAddress", addressLocality: "Newport Beach", addressRegion: "CA", addressCountry: "US" },
    },
    areaServed: [
      { "@type": "City", name: "Newport Beach, CA" },
      { "@type": "AdministrativeArea", name: "Orange County, CA" },
      { "@type": "Country", name: "United States" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Payment Management Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Payment Health Audit",
            description:
              "One-time audit of processing statements and fees, effective rate, reserve exposure, chargeback ratio against Visa and Mastercard thresholds.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Stabilization & Placement",
            description:
              "Project to fix the underwriting file and website compliance, place a dedicated MID through BlueCrest's processor and bank connections, set up backup MIDs so the business runs on a small portfolio of accounts, and put MID routing and health monitoring in place.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ongoing Payment Oversight",
            description:
              "Recurring payments section in the monthly controller report covering fees as a percentage of sales, authorization rate, chargeback ratio, reserves held and released, MID health trend, and payouts reconciled to the books.",
          },
        },
      ],
    },
  };
}
