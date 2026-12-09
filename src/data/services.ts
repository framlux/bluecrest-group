export interface Service {
  slug: string;
  /** Menu label and H1/title phrase (Developer Update List item 4). */
  name: string;
  /** Services page card text. */
  shortDescription: string;
  /** Fills "discuss your ___ needs" on the page's Get Started form. */
  consultationPhrase: string;
  /** Contact form dropdown value, where it differs from the menu name. */
  formLabel?: string;
  /** Has its own page under src/app instead of the standard layout in service-content.ts. */
  customPage?: true;
  category: "accounting" | "cfo" | "tax";
  relatedSlugs: string[];
  updatedAt: string;
}

/** Item 4 order: the order every menu, footer list, dropdown, and card grid uses. */
export const services: Service[] = [
  // Accounting and Controller Services
  {
    slug: "fractional-controller-services",
    name: "Fractional Controller Services",
    shortDescription: "Controller oversight for accurate books, timely reporting, and strong internal controls, without the cost of a full-time hire.",
    consultationPhrase: "fractional controller",
    category: "accounting",
    relatedSlugs: ["bookkeeping-and-reconciliation", "accounting-system-setup", "audit-preparation"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "bookkeeping-and-reconciliation",
    name: "Bookkeeping and Reconciliation Services",
    shortDescription: "Monthly bookkeeping, bank and credit card reconciliations, general ledger management, and historical cleanup that keep your books accurate and current.",
    consultationPhrase: "bookkeeping and reconciliation",
    category: "accounting",
    relatedSlugs: ["fractional-controller-services", "payroll-and-hr-services", "merchant-account-management"],
    updatedAt: "2026-12-08",
  },
  {
    slug: "payroll-and-hr-services",
    name: "Payroll and HR Services",
    shortDescription: "Payroll setup and ongoing processing across one or multiple locations, with payroll reporting, labor cost tracking by location, and payroll entries recorded to your general ledger.",
    consultationPhrase: "payroll and HR",
    category: "accounting",
    relatedSlugs: ["bookkeeping-and-reconciliation", "merchant-account-management", "accounting-system-setup"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "merchant-account-management",
    name: "Payment Management",
    shortDescription: "A payment health audit, merchant account placement and stabilization, and ongoing payment oversight inside your monthly controller report.",
    consultationPhrase: "payment management",
    formLabel: "Credit Card Processing / Merchant Account Help",
    customPage: true,
    category: "accounting",
    relatedSlugs: ["bookkeeping-and-reconciliation", "fractional-controller-services"],
    updatedAt: "2026-12-08",
  },
  {
    slug: "accounting-system-setup",
    name: "Accounting Software Setup and Migration",
    shortDescription: "Setup, migration, and automation for QuickBooks, Xero, NetSuite, Yardi, and other accounting software, including chart of accounts design, historical data imports, and multi-entity configuration.",
    consultationPhrase: "accounting software setup and migration",
    category: "accounting",
    relatedSlugs: ["bookkeeping-and-reconciliation", "fractional-controller-services", "startup-business-services"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "startup-business-services",
    name: "Startup Accounting and Finance",
    shortDescription: "Accounting and finance set up correctly from day one. We handle state registration, formation documents, entity structure, and your accounting system.",
    consultationPhrase: "startup accounting and finance",
    category: "accounting",
    relatedSlugs: ["bookkeeping-and-reconciliation", "payroll-and-hr-services", "accounting-system-setup"],
    updatedAt: "2026-10-20",
  },

  // Fractional CFO Services
  {
    slug: "fractional-cfo-services",
    name: "Fractional CFO Services",
    shortDescription: "Part-time CFO leadership without a full-time hire. We lead cash flow forecasting, budgeting, pricing and profitability analysis, financing strategy, and investor and lender reporting.",
    consultationPhrase: "fractional CFO",
    category: "cfo",
    relatedSlugs: ["financial-planning-and-analysis", "financial-modeling", "fundraising-support"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "financial-planning-and-analysis",
    name: "Financial Planning and Analysis (FP&A)",
    shortDescription: "Annual budgets, rolling forecasts, and cash flow projections, with monthly budget-to-actual variance analysis tied to your KPIs.",
    consultationPhrase: "financial planning and analysis",
    category: "cfo",
    relatedSlugs: ["financial-modeling", "fundraising-support", "bookkeeping-and-reconciliation"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "financial-modeling",
    name: "Financial Modeling and Analysis",
    shortDescription: "Custom financial models for pricing, cost structure, profitability, and growth plans, with scenario and break-even analysis.",
    consultationPhrase: "financial modeling and analysis",
    category: "cfo",
    relatedSlugs: ["financial-planning-and-analysis", "fundraising-support", "mergers-acquisitions-advisory"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "fundraising-support",
    name: "Fundraising Support",
    shortDescription: "Pitch deck financials, pro formas, and the diligence package investors and lenders expect, for equity or debt funding.",
    consultationPhrase: "fundraising support",
    category: "cfo",
    relatedSlugs: ["financial-modeling", "financial-planning-and-analysis", "mergers-acquisitions-advisory"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "mergers-acquisitions-advisory",
    name: "Mergers and Acquisitions Advisory",
    shortDescription: "Buy-side and sell-side financial support alongside your investment bank, broker, or ownership team, including due diligence, deal models, earnings normalization, and the financial package buyers expect.",
    consultationPhrase: "mergers and acquisitions advisory",
    category: "cfo",
    relatedSlugs: ["financial-modeling", "financial-planning-and-analysis", "fundraising-support"],
    updatedAt: "2026-10-20",
  },

  // Tax Planning and Audit Readiness
  {
    slug: "tax-strategy-planning",
    name: "Business Tax Planning",
    shortDescription: "Year-round tax planning coordinated with your CPA or our tax partners. We keep your books tax-ready, track estimated tax payments, and model the tax impact of major decisions, such as entity elections.",
    consultationPhrase: "business tax planning",
    category: "tax",
    relatedSlugs: ["sales-tax-compliance", "audit-preparation", "financial-planning-and-analysis"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "sales-tax-compliance",
    name: "Sales Tax Compliance",
    shortDescription: "Sales and use tax compliance in every state where you sell, including reconciliation across all your sales channels, return preparation, and filing.",
    consultationPhrase: "sales tax compliance",
    category: "tax",
    relatedSlugs: ["tax-strategy-planning", "accounting-system-setup", "bookkeeping-and-reconciliation"],
    updatedAt: "2026-10-20",
  },
  {
    slug: "audit-preparation",
    name: "Audit Preparation Services",
    shortDescription: "Audit readiness for financial statement, lender, and investor audits. We reconcile accounts, prepare schedules and supporting documentation, and coordinate with your auditors.",
    consultationPhrase: "audit preparation",
    category: "tax",
    relatedSlugs: ["bookkeeping-and-reconciliation", "tax-strategy-planning", "fractional-controller-services"],
    updatedAt: "2026-10-20",
  },
];

export const serviceCategories = [
  { id: "accounting", name: "Accounting and Controller Services", description: "Clean books, reliable close, and controller oversight" },
  { id: "cfo", name: "Fractional CFO Services", description: "Planning, analysis, and strategic financial leadership" },
  { id: "tax", name: "Tax Planning and Audit Readiness", description: "Tax planning coordination and audit preparation" },
] as const;

/** The contact form value for a service. */
export function serviceFormLabel(service: Service): string {
  return service.formLabel ?? service.name;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

/** A category's services in item 4 order. */
export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((s) => s.category === category);
}

const ANCHOR_SERVICE = "fractional-cfo-services";
/** The startup page's related links are spelled out in the content doc, without the CFO anchor. */
const NO_ANCHOR = new Set([ANCHOR_SERVICE, "startup-business-services"]);

/** Service pages link to Fractional CFO Services plus their curated related services (T13). */
export function getRelatedServices(currentSlug: string): Service[] {
  const current = getServiceBySlug(currentSlug);
  const slugs = [
    ...(NO_ANCHOR.has(currentSlug) ? [] : [ANCHOR_SERVICE]),
    ...(current?.relatedSlugs ?? []),
  ];
  return [...new Set(slugs)]
    .filter((slug) => slug !== currentSlug)
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => Boolean(s));
}
