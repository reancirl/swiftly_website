/* ================================================================== */
/* Pricing & Tailored Inquiry Form Schemas (12 offerings)             */
/* ================================================================== */

export type PricingEntry = {
  id: string;
  name: string;
  kind: "product" | "service";
  category: string;
  badge?: string;
  basePrice: string;
  priceNote?: string;
  ctaLabel: string;
  href: string;
  externalUrl?: string;
  externalLabel?: string;
};

export const productPricing: PricingEntry[] = [
  {
    id: "rentalos",
    name: "RentalOS",
    kind: "product",
    category: "Car Rental ERP",
    basePrice: "₱3,900",
    priceNote: "Base price",
    ctaLabel: "Request a demo",
    href: "/contact?product=RentalOS",
  },
  {
    id: "autoops",
    name: "AutoOps",
    kind: "product",
    category: "Car Dealership ERP",
    basePrice: "₱4,900",
    priceNote: "Base price",
    ctaLabel: "Request a demo",
    href: "/contact?product=AutoOps",
  },
  {
    id: "retailcore",
    name: "RetailCore",
    kind: "product",
    category: "Multi-Branch POS & Inventory",
    basePrice: "₱1,500 / month",
    priceNote: "Per branch",
    ctaLabel: "Request a demo",
    href: "/contact?product=RetailCore",
  },
  {
    id: "flexpos",
    name: "FlexPOS",
    kind: "product",
    category: "Customizable POS & Inventory",
    basePrice: "₱1,500",
    priceNote: "Base price",
    ctaLabel: "Request a demo",
    href: "/contact?product=FlexPOS",
  },
  {
    id: "planora",
    name: "Planora",
    kind: "product",
    category: "AI-First Project Management",
    basePrice: "₱2,500 / month",
    priceNote: "Entire org, up to 10 users",
    ctaLabel: "Request a demo",
    href: "/contact?product=Planora",
    externalUrl: "https://planora.swiftlyapps.tech",
    externalLabel: "Visit site",
  },
  {
    id: "discipleos",
    name: "DiscipleOS",
    kind: "product",
    category: "Church Management",
    basePrice: "₱1,500 / month",
    priceNote: "Base price",
    ctaLabel: "Request a demo",
    href: "/contact?product=DiscipleOS",
  },
  {
    id: "swiftly-school-systems",
    name: "Swiftly School Systems",
    kind: "product",
    category: "School Management",
    basePrice: "₱20 / student / month",
    priceNote: "Base price",
    ctaLabel: "Request a demo",
    href: "/contact?product=Swiftly+School+Systems",
  },
];

export const servicePricing: PricingEntry[] = [
  {
    id: "ai-consultancy",
    name: "AI Consultancy",
    kind: "service",
    category: "Workflow Audits & AI Adoption",
    badge: "First in the Region",
    basePrice: "₱25,000",
    priceNote: "Base price",
    ctaLabel: "Book a consultation",
    href: "/contact?service=AI+Consultancy",
  },
  {
    id: "custom-software",
    name: "Custom Software & Internal Platforms",
    kind: "service",
    category: "ERPs, Dashboards & MVPs",
    basePrice: "₱50,000",
    priceNote: "Base price",
    ctaLabel: "Book a consultation",
    href: "/contact?service=Custom+Software+%26+Internal+Platforms",
  },
  {
    id: "websites-ecommerce-seo",
    name: "Websites, Ecommerce & SEO",
    kind: "service",
    category: "Sites, Storefronts & Search",
    basePrice: "₱20,000",
    priceNote: "Base price",
    ctaLabel: "Book a consultation",
    href: "/contact?service=Websites%2C+Ecommerce+%26+SEO",
  },
  {
    id: "forward-deployed-engineering",
    name: "Forward Deployed Engineering",
    kind: "service",
    category: "Embedded Engineering",
    basePrice: "₱50,000",
    priceNote: "Base price",
    ctaLabel: "Book a consultation",
    href: "/contact?service=Forward+Deployed+Engineering",
  },
  {
    id: "corporate-ai-training",
    name: "Corporate AI Training & Workshops",
    kind: "service",
    category: "Team Upskilling",
    basePrice: "₱500 / head",
    priceNote: "Base price",
    ctaLabel: "Book a consultation",
    href: "/contact?service=Corporate+AI+Training+%26+Workshops",
  },
];

export type InquiryField =
  | {
      name: string;
      label: string;
      type: "select";
      options: string[];
      required?: boolean;
    }
  | {
      name: string;
      label: string;
      type: "text";
      placeholder: string;
      required?: boolean;
    }
  | {
      name: string;
      label: string;
      type: "checkbox-group";
      options: string[];
    };

export type InquiryFormConfig = {
  id: string;
  name: string;
  kind: "product" | "service";
  badge: string;
  basePriceSummary: string;
  intro: string;
  submitLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  fields: InquiryField[];
};

export const inquiryFormConfigs: InquiryFormConfig[] = [
  /* ------------------------ 7 Product Forms ------------------------ */
  {
    id: "rentalos",
    name: "RentalOS",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱3,900",
    intro:
      "Tell us about your car rental operation so we can tailor your RentalOS demo.",
    submitLabel: "Request RentalOS demo",
    messageLabel: "Anything specific you want to see in RentalOS?",
    messagePlaceholder:
      "Share how you currently handle bookings, deposits, driver schedules, or fleet tracking.",
    fields: [
      {
        name: "fleet_size",
        label: "Current fleet size",
        type: "select",
        required: true,
        options: [
          "1 to 10 vehicles",
          "11 to 30 vehicles",
          "31 to 75 vehicles",
          "75+ vehicles",
        ],
      },
      {
        name: "rental_model",
        label: "Rental type",
        type: "select",
        required: true,
        options: [
          "Self-drive",
          "Chauffeur-driven",
          "Both self-drive and chauffeur",
        ],
      },
      {
        name: "locations",
        label: "Operating locations",
        type: "select",
        options: ["1 location", "2 to 3 locations", "4+ locations"],
      },
    ],
  },
  {
    id: "autoops",
    name: "AutoOps",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱4,900",
    intro:
      "Share your dealership setup and workflows so we can prepare a focused AutoOps walkthrough.",
    submitLabel: "Request AutoOps demo",
    messageLabel: "Tell us about your dealership workflows",
    messagePlaceholder:
      "Share any reporting, inventory, or multi-branch needs you want AutoOps to cover.",
    fields: [
      {
        name: "dealership_branches",
        label: "Number of dealership branches",
        type: "select",
        required: true,
        options: ["Single branch", "2 to 3 branches", "4+ branches"],
      },
      {
        name: "departments",
        label: "Departments to cover",
        type: "checkbox-group",
        options: [
          "Vehicle inventory",
          "Sales & quotations",
          "After-sales & service",
          "Parts & billing",
        ],
      },
      {
        name: "current_tools",
        label: "What system do you use today? (optional)",
        type: "text",
        placeholder: "e.g. Spreadsheets, legacy DMS, manual records",
      },
    ],
  },
  {
    id: "retailcore",
    name: "RetailCore",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱1,500 / month per branch",
    intro:
      "Tell us about your retail branches so we can walk you through RetailCore's multi-branch setup.",
    submitLabel: "Request RetailCore demo",
    messageLabel: "Tell us about your branch and inventory setup",
    messagePlaceholder:
      "Share how you currently sync stock, monitor branch sales, or manage transfers.",
    fields: [
      {
        name: "branch_count",
        label: "Number of retail branches",
        type: "select",
        required: true,
        options: ["2 to 3 branches", "4 to 10 branches", "11+ branches"],
      },
      {
        name: "retail_category",
        label: "Retail category",
        type: "text",
        required: true,
        placeholder: "e.g. Baking supplies, grocery, hardware, apparel",
      },
      {
        name: "priorities",
        label: "Key priorities",
        type: "checkbox-group",
        options: [
          "Centralized inventory",
          "Branch sales monitoring",
          "Stock transfers",
          "Cashier checkout POS",
        ],
      },
    ],
  },
  {
    id: "flexpos",
    name: "FlexPOS",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱1,500",
    intro:
      "Tell us what kind of shop you run so we can show how FlexPOS adapts to your counter workflow.",
    submitLabel: "Request FlexPOS demo",
    messageLabel: "Any custom workflow details?",
    messagePlaceholder:
      "Share special checkout needs like modifiers, weight-based pricing, court bookings, or combos.",
    fields: [
      {
        name: "business_type",
        label: "Type of business",
        type: "select",
        required: true,
        options: [
          "Coffee shop / Cafe",
          "Pickleball / Sports court",
          "Food stall / Restaurant",
          "Computer / Tech shop",
          "Meat / Fresh shop",
          "Other retail business",
        ],
      },
      {
        name: "terminals",
        label: "Counters or terminals needed",
        type: "select",
        required: true,
        options: ["1 counter", "2 to 3 counters", "4+ counters"],
      },
      {
        name: "hardware_status",
        label: "Hardware setup (optional)",
        type: "text",
        placeholder: "e.g. Existing tablet/PC, thermal printer, barcode scanner",
      },
    ],
  },
  {
    id: "planora",
    name: "Planora",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱2,500 / month (entire org, up to 10 users)",
    intro:
      "Tell us about your team and projects so we can show how Planora removes admin friction.",
    submitLabel: "Request Planora demo",
    messageLabel: "How does your team manage work today?",
    messagePlaceholder:
      "Share your biggest coordination headaches or workflows you want automated.",
    fields: [
      {
        name: "team_size",
        label: "Organization size",
        type: "select",
        required: true,
        options: [
          "Up to 10 users (Base org)",
          "11 to 25 users",
          "26 to 50 users",
          "50+ users",
        ],
      },
      {
        name: "use_case",
        label: "Primary use case",
        type: "select",
        required: true,
        options: [
          "Software & product teams",
          "Agency & client delivery",
          "Operations & admin",
          "Company-wide workspace",
        ],
      },
      {
        name: "current_tool",
        label: "Tool you are switching from (optional)",
        type: "text",
        placeholder: "e.g. Trello, Asana, ClickUp, Notion, Spreadsheets",
      },
    ],
  },
  {
    id: "discipleos",
    name: "DiscipleOS",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱1,500 / month",
    intro:
      "Tell us about your church community so we can walk you through DiscipleOS.",
    submitLabel: "Request DiscipleOS demo",
    messageLabel: "Tell us about your church admin needs",
    messagePlaceholder:
      "Share how you organize membership, small groups, attendance, or ministry teams today.",
    fields: [
      {
        name: "congregation_size",
        label: "Estimated congregation size",
        type: "select",
        required: true,
        options: [
          "Under 150 members",
          "150 to 500 members",
          "500 to 1,500 members",
          "1,500+ members",
        ],
      },
      {
        name: "campuses",
        label: "Campuses or satellite churches",
        type: "select",
        options: ["Single church", "2 to 3 campuses", "4+ campuses"],
      },
      {
        name: "ministry_focus",
        label: "Areas you want to organize",
        type: "checkbox-group",
        options: [
          "Member directory",
          "Small groups & discipleship",
          "Attendance & events",
          "Ministry coordination",
        ],
      },
    ],
  },
  {
    id: "swiftly-school-systems",
    name: "Swiftly School Systems",
    kind: "product",
    badge: "Product Demo",
    basePriceSummary: "Base price: ₱20 / student / month",
    intro:
      "Tell us about your school and student population so we can prepare a tailored walkthrough.",
    submitLabel: "Request School Systems demo",
    messageLabel: "Tell us about your school administration goals",
    messagePlaceholder:
      "Share your current enrollment, records, grading, or billing workflows.",
    fields: [
      {
        name: "student_count",
        label: "Estimated student population",
        type: "select",
        required: true,
        options: [
          "Under 300 students",
          "300 to 1,000 students",
          "1,000 to 3,000 students",
          "3,000+ students",
        ],
      },
      {
        name: "school_level",
        label: "School level",
        type: "select",
        required: true,
        options: [
          "Preschool / Elementary",
          "Junior & Senior High",
          "College / Higher Education",
          "K-12 / Multi-level",
        ],
      },
      {
        name: "school_modules",
        label: "Key workflows needed",
        type: "checkbox-group",
        options: [
          "Enrollment & admissions",
          "Student records & grading",
          "Billing & tuition",
          "Parent & student portal",
        ],
      },
    ],
  },

  /* ------------------------ 5 Service Forms ------------------------ */
  {
    id: "ai-consultancy",
    name: "AI Consultancy",
    kind: "service",
    badge: "First in the Region",
    basePriceSummary: "Base price: ₱25,000",
    intro:
      "Share where your team spends the most manual effort so we can prepare for your AI consultation.",
    submitLabel: "Book AI consultation",
    messageLabel: "What workflows or challenges should we look at first?",
    messagePlaceholder:
      "Tell us about repetitive processes, data bottlenecks, or AI ideas you want evaluated.",
    fields: [
      {
        name: "org_size",
        label: "Team size",
        type: "select",
        required: true,
        options: [
          "1 to 10 people",
          "11 to 50 people",
          "51 to 200 people",
          "200+ people",
        ],
      },
      {
        name: "ai_goals",
        label: "What are you looking to achieve?",
        type: "checkbox-group",
        options: [
          "AI readiness & workflow audit",
          "Internal automation & AI agents",
          "Integrating AI into existing tools",
          "Leadership & strategy advisory",
        ],
      },
      {
        name: "top_bottleneck",
        label: "Biggest manual bottleneck today (optional)",
        type: "text",
        placeholder: "e.g. Manual reporting, customer support triage, data entry",
      },
    ],
  },
  {
    id: "custom-software",
    name: "Custom Software & Internal Platforms",
    kind: "service",
    badge: "Service Consultation",
    basePriceSummary: "Base price: ₱50,000",
    intro:
      "Tell us what system you need built or replaced so we can scope the right approach together.",
    submitLabel: "Book consultation",
    messageLabel: "Describe the system or problem you want to solve",
    messagePlaceholder:
      "Share who will use the platform, key workflows, and what success looks like.",
    fields: [
      {
        name: "project_type",
        label: "Project type",
        type: "select",
        required: true,
        options: [
          "New internal operations platform / ERP",
          "Replacing off-the-shelf software",
          "SaaS MVP from scratch",
          "Modernizing an existing system",
        ],
      },
      {
        name: "target_timeline",
        label: "Target timeline",
        type: "select",
        required: true,
        options: [
          "ASAP (1 to 2 months)",
          "Next quarter",
          "Flexible / exploring",
        ],
      },
      {
        name: "integrations",
        label: "Existing tools to replace or connect (optional)",
        type: "text",
        placeholder: "e.g. QuickBooks, HubSpot, Buildertrend, spreadsheets",
      },
    ],
  },
  {
    id: "websites-ecommerce-seo",
    name: "Websites, Ecommerce & SEO",
    kind: "service",
    badge: "Service Consultation",
    basePriceSummary: "Base price: ₱20,000",
    intro:
      "Share what you want to launch or improve on the web and we will map out the best plan.",
    submitLabel: "Book consultation",
    messageLabel: "Tell us about your website or storefront goals",
    messagePlaceholder:
      "Share pages needed, catalog size, SEO goals, or what is not working on your current site.",
    fields: [
      {
        name: "web_scope",
        label: "What do you need?",
        type: "checkbox-group",
        options: [
          "Company or marketing website",
          "Shopify storefront / theme",
          "Custom Shopify app",
          "Technical SEO & performance",
        ],
      },
      {
        name: "primary_goal",
        label: "Primary goal",
        type: "select",
        required: true,
        options: [
          "Generate more leads & inquiries",
          "Grow online sales",
          "Improve site speed & search rankings",
          "Refresh brand presence",
        ],
      },
      {
        name: "existing_url",
        label: "Current website URL (optional)",
        type: "text",
        placeholder: "https://yourcompany.com",
      },
    ],
  },
  {
    id: "forward-deployed-engineering",
    name: "Forward Deployed Engineering",
    kind: "service",
    badge: "Service Consultation",
    basePriceSummary: "Base price: ₱50,000",
    intro:
      "Tell us about your engineering needs so we can match the right embedded builder or pod.",
    submitLabel: "Book FDE consultation",
    messageLabel: "What problems should our embedded engineer own?",
    messagePlaceholder:
      "Share your stack, operational challenges, and how you work with internal stakeholders.",
    fields: [
      {
        name: "fde_setup",
        label: "Engagement setup",
        type: "select",
        required: true,
        options: [
          "Single embedded engineer",
          "Small engineering pod",
          "Not sure yet",
        ],
      },
      {
        name: "fde_duration",
        label: "Expected duration",
        type: "select",
        required: true,
        options: ["1 to 3 months", "3 to 6 months", "Ongoing partnership"],
      },
      {
        name: "fde_focus",
        label: "Core focus areas",
        type: "checkbox-group",
        options: [
          "Legacy system integration",
          "Operational automation",
          "AI rollout",
          "Internal product engineering",
        ],
      },
    ],
  },
  {
    id: "corporate-ai-training",
    name: "Corporate AI Training & Workshops",
    kind: "service",
    badge: "Workshop Inquiry",
    basePriceSummary: "Base price: ₱500 / head",
    intro:
      "Tell us about your team so we can tailor a practical, hands-on AI workshop around their real work.",
    submitLabel: "Book AI workshop",
    messageLabel: "What skills or outcomes do you want for your team?",
    messagePlaceholder:
      "Share your preferred dates, tools your team uses, and what you want everyone walking away able to do.",
    fields: [
      {
        name: "participant_count",
        label: "Estimated number of participants",
        type: "select",
        required: true,
        options: [
          "10 to 20 participants",
          "21 to 50 participants",
          "51 to 100 participants",
          "100+ participants",
        ],
      },
      {
        name: "workshop_format",
        label: "Preferred format",
        type: "select",
        required: true,
        options: [
          "On-site workshop",
          "Live online session",
          "Hybrid / multi-session program",
        ],
      },
      {
        name: "departments",
        label: "Departments attending",
        type: "checkbox-group",
        options: [
          "Leadership & managers",
          "Operations & admin",
          "Sales & marketing",
          "Engineering & IT",
        ],
      },
    ],
  },
];

export function findInquiryConfig(
  productParam?: string,
  serviceParam?: string,
): InquiryFormConfig | undefined {
  if (productParam) {
    const target = productParam.trim().toLowerCase();
    return inquiryFormConfigs.find(
      (c) =>
        c.kind === "product" &&
        (c.name.toLowerCase() === target || c.id.toLowerCase() === target),
    );
  }
  if (serviceParam) {
    const target = serviceParam.trim().toLowerCase();
    return inquiryFormConfigs.find(
      (c) =>
        c.kind === "service" &&
        (c.name.toLowerCase() === target || c.id.toLowerCase() === target),
    );
  }
  return undefined;
}
