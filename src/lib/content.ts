/* ================================================================== */
/* Swiftly PH Services                                                */
/* ================================================================== */

export type ServiceItem = {
  id: string;
  name: string;
  badge?: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  href: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export const services: ServiceItem[] = [
  {
    id: "ai-consultancy",
    name: "AI Consultancy",
    badge: "First in the Region",
    summary:
      "As the first AI consultancy in the region, we help businesses adopt AI where it actually moves the needle: auditing real workflows, automating manual operations, and integrating practical AI tools into existing systems.",
    highlights: [
      "AI readiness and workflow audits",
      "Practical AI agents and internal automation",
      "Integrating AI into existing business tools",
      "Clear roadmap focused on measurable ROI",
    ],
    ctaLabel: "Book an AI consultation",
    href: "/contact?service=AI+Consultancy",
  },
  {
    id: "custom-software",
    name: "Custom Software & Internal Platforms",
    summary:
      "Bespoke ERPs, operational dashboards, and SaaS MVPs shaped around how your business actually runs, including replacing rigid or costly off-the-shelf tools.",
    highlights: [
      "Custom ERPs and internal ops systems",
      "Replacing legacy or off-the-shelf software",
      "MVP product engineering from idea to launch",
      "Integrations with tools like QuickBooks and HubSpot",
    ],
    ctaLabel: "Discuss a custom build",
    href: "/contact?service=Custom+Software+%26+Internal+Platforms",
  },
  {
    id: "websites-ecommerce-seo",
    name: "Websites, Ecommerce & SEO",
    summary:
      "Fast marketing sites, Shopify storefronts and custom apps, and technical SEO foundations designed to load quickly and compound organic discovery over time.",
    highlights: [
      "High-speed marketing and publishing websites",
      "Shopify storefront builds, apps, and maintenance",
      "Technical SEO and structured data foundations",
      "Conversion-focused design and ongoing care",
    ],
    ctaLabel: "Start a web project",
    href: "/contact?service=Websites%2C+Ecommerce+%26+SEO",
  },
  {
    id: "forward-deployed-engineering",
    name: "Forward Deployed Engineering",
    summary:
      "Embedded engineers working directly alongside your team to understand operations firsthand, own tough integrations end to end, and ship working systems into production.",
    highlights: [
      "Direct collaboration with your internal stakeholders",
      "End-to-end ownership of technical bottlenecks",
      "Rapid prototyping and production deployment",
      "Clean documentation and team knowledge transfer",
    ],
    ctaLabel: "Inquire about FDE",
    href: "/contact?service=Forward+Deployed+Engineering",
  },
  {
    id: "corporate-ai-training",
    name: "Corporate AI Training & Workshops",
    summary:
      "Hands-on workshops and upskilling programs built for teams adopting AI in the modern world, covering practical workflows for developers, operations, marketing, and leadership.",
    highlights: [
      "Tailored workshops for your company's real tasks",
      "Hands-on AI workflows for technical and non-technical teams",
      "Safe, responsible adoption guidelines",
      "Backed by our Swiftly Academy curriculum",
    ],
    ctaLabel: "Book a team workshop",
    href: "/contact?service=Corporate+AI+Training+%26+Workshops",
    secondaryLabel: "Explore Swiftly Academy",
    secondaryHref: "/waitlist",
  },
];

/* ================================================================== */
/* Swiftly PH Software Products (7 locked product identities)         */
/* ================================================================== */

export type ProductItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
  /** Optional featured client project using or related to this product */
  clientProjectSlug?: string;
  clientProjectLabel?: string;
};

export const products: ProductItem[] = [
  {
    id: "rentalos",
    name: "RentalOS",
    category: "Car Rental ERP",
    description:
      "An operational platform for car rental businesses that brings together fleet management, bookings, payments, reporting, and daily rental workflows.",
    ctaLabel: "Request a demo",
    href: "/contact?product=RentalOS",
    clientProjectSlug: "8drive-car-rental-erp",
    clientProjectLabel: "Used by 8Drive",
  },
  {
    id: "autoops",
    name: "AutoOps",
    category: "Car Dealership ERP",
    description:
      "A dealership-focused enterprise platform designed to centralize automotive business records and internal operations.",
    ctaLabel: "Request a demo",
    href: "/contact?product=AutoOps",
    clientProjectSlug: "wuling-car-dealership-erp",
    clientProjectLabel: "See Wuling project",
  },
  {
    id: "retailcore",
    name: "RetailCore",
    category: "Multi-Branch POS & Inventory",
    description:
      "A cloud-based retail and inventory system for businesses operating across multiple locations, with centralized sales, inventory, and stock-management workflows. Used by five client businesses across multiple branches.",
    ctaLabel: "Request a demo",
    href: "/contact?product=RetailCore",
    clientProjectSlug: "tomas-baking-supplies-pos",
    clientProjectLabel: "Used by TOMAS Baking Supplies",
  },
  {
    id: "flexpos",
    name: "FlexPOS",
    category: "Customizable POS & Inventory",
    description:
      "A flexible point-of-sale and inventory solution tailored to the workflows of different businesses, including coffee shops, pickleball courts, food stalls, computer shops, and meat shops.",
    ctaLabel: "Request a demo",
    href: "/contact?product=FlexPOS",
  },
  {
    id: "planora",
    name: "Planora",
    category: "AI-First Project Management",
    description:
      "An AI-powered collaborative workspace with live project boards, tasks, assignments, checklists, natural-language assistance, and automated routines designed to reduce administrative friction.",
    ctaLabel: "Visit Planora",
    href: "https://planora.swiftlyapps.tech",
    external: true,
  },
  {
    id: "discipleos",
    name: "DiscipleOS",
    category: "Church Management",
    description:
      "A church management system focused on organizing membership, ministry records, and day-to-day church administration.",
    ctaLabel: "Request a demo",
    href: "/contact?product=DiscipleOS",
  },
  {
    id: "swiftly-school-systems",
    name: "Swiftly School Systems",
    category: "School Management",
    description:
      "A school management platform designed to simplify school records, enrollment, and everyday administrative workflows.",
    ctaLabel: "Request a demo",
    href: "/contact?product=Swiftly+School+Systems",
  },
];

/* ================================================================== */
/* Featured Client Projects (clearly distinct from Products)          */
/* ================================================================== */

export type ProjectCategory = "apps" | "commerce" | "web";

export type CaseStudy = {
  slug: string;
  service?: "seo" | "development" | "content";
  category?: ProjectCategory;
  featured?: boolean;
  client: string;
  title: string;
  type: string;
  problem: string;
  solution: string;
  outcome: string;
  metric: string;
  /** Optional approved visual asset. Omit when no approved image exists. */
  cover?: string;
  coverFit?: "cover" | "contain";
  coverBackground?: "dark" | "light";
  brief: string;
  challenge: string;
  approach: string[];
  outcomeBody: string;
  stats: { label: string; value: string }[];
  stack: string[];
  testimonial?: { quote: string; author: string; role: string };
  /** Public-facing client site only (never sign-in-only internal portals). */
  website?: string;
  /** Optional Swiftly PH product associated with this client engagement */
  relatedProductName?: string;
  publishedAt: string;
};

export function getProjectCategory(study: CaseStudy): ProjectCategory {
  if (study.category) return study.category;
  const hay = `${study.type} ${study.stack.join(" ")}`.toLowerCase();
  if (
    hay.includes("shopify") ||
    hay.includes("ecommerce") ||
    hay.includes("storefront")
  ) {
    return "commerce";
  }
  if (
    hay.includes("erp") ||
    hay.includes("pos") ||
    hay.includes("internal") ||
    hay.includes("lending") ||
    hay.includes("loan") ||
    hay.includes("field-service") ||
    hay.includes("training") ||
    hay.includes("marketplace") ||
    hay.includes("mvp") ||
    hay.includes("web app")
  ) {
    return "apps";
  }
  return "web";
}

export const caseStudies: CaseStudy[] = [
  /* ---------------------------------------------------------------- */
  /* Core Featured Client Projects                                    */
  /* ---------------------------------------------------------------- */
  {
    slug: "8drive-car-rental-erp",
    service: "development",
    category: "apps",
    featured: true,
    client: "8Drive",
    title: "Car rental ERP supporting full vehicle-hire operations",
    type: "Car Rental ERP · Custom Software",
    problem:
      "A booking-only setup could no longer keep up with fleet availability, rental agreements, payments, and day-to-day rental operations.",
    solution:
      "Evolved the system into a unified car rental ERP covering fleet management, bookings, payments, reporting, and broader rental workflows.",
    outcome: "Unified operational ERP for the rental business",
    metric: "Car Rental ERP",
    cover: "/images/8drive-erp-cover.png",
    coverFit: "contain",
    coverBackground: "light",
    brief:
      "8Drive is a car rental client running on our car rental ERP. What started as a booking-only setup evolved into a full operational application bringing fleet tracking, bookings, payments, and reporting together for daily operations.",
    challenge:
      "Running a car rental operation involves much more than taking reservations: vehicle availability, non-overlapping booking schedules, rental agreements, deposits, payments, and operational reporting all need to stay aligned. The original booking-only system could not support the wider business.",
    approach: [
      "Expanded the booking-only setup into an integrated car rental ERP shaped around daily operations.",
      "Centralized fleet records, vehicle availability, and booking schedules in one system.",
      "Connected rental agreements, payments, and operational reporting to reduce manual tracking.",
      "Deployed on RentalOS to give the team a single reliable operational workspace.",
    ],
    outcomeBody:
      "8Drive moved from a narrow booking tool to a single application supporting the broader rental operation, bringing fleet, bookings, payments, and reporting into one cohesive workflow.",
    stats: [
      { label: "Domain", value: "Car rental ERP" },
      { label: "Evolution", value: "Booking to full ERP" },
      { label: "Product", value: "RentalOS client" },
    ],
    stack: [
      "Car rental ERP",
      "Fleet management",
      "Bookings & payments",
      "Operational reporting",
    ],
    website: "https://8drivecars.com/",
    relatedProductName: "RentalOS",
    publishedAt: "2026-10-13",
  },
  {
    slug: "wuling-car-dealership-erp",
    service: "development",
    category: "apps",
    featured: true,
    client: "Wuling",
    title: "Car dealership ERP for automotive records and internal operations",
    type: "Car Dealership ERP · Enterprise Software",
    problem:
      "Automotive dealership operations span vehicle records, sales processes, and internal workflows that easily fragment across disconnected tools.",
    solution:
      "Developed a dealership-focused ERP platform to centralize automotive business records and streamline internal operations.",
    outcome: "Centralized automotive dealership ERP",
    metric: "Car Dealership ERP",
    cover: "/images/mikaro-wuling-cover.svg",
    coverFit: "contain",
    coverBackground: "light",
    brief:
      "A dealership-focused enterprise ERP developed for Wuling dealership workflows, designed to bring automotive business records and internal operations into one centralized system.",
    challenge:
      "Dealership teams manage interconnected records across vehicle inventory, customer inquiries, quotations, and internal operational steps. Keeping those records consistent requires software purpose-built around automotive dealership workflows.",
    approach: [
      "Modeled core automotive dealership records and internal operational workflows in one platform.",
      "Designed structured modules to keep vehicle, sales, and operational information centralized.",
      "Aligned the platform architecture with Swiftly's AutoOps dealership ERP offering.",
    ],
    outcomeBody:
      "Delivered a developed car dealership ERP solution tailored to automotive operations, providing a centralized system for dealership records and internal workflows.",
    stats: [
      { label: "Domain", value: "Car dealership ERP" },
      { label: "Scope", value: "Internal operations" },
      { label: "Product", value: "AutoOps" },
    ],
    stack: [
      "Car dealership ERP",
      "Automotive records",
      "Internal operations",
      "Web application",
    ],
    relatedProductName: "AutoOps",
    publishedAt: "2026-10-13",
  },
  {
    slug: "tomas-baking-supplies-pos",
    service: "development",
    category: "apps",
    featured: true,
    client: "TOMAS Baking Supplies",
    title: "Cloud-based multi-branch POS, inventory, and sales system",
    type: "Multi-Branch Retail · Inventory · Sales",
    problem:
      "Operating across five retail branches made keeping stock levels, point-of-sale transactions, and sales records synchronized difficult.",
    solution:
      "Delivered a cloud-based multi-branch POS, inventory, and sales system that centralizes stock and sales workflows across all five locations.",
    outcome: "Centralized POS and inventory across five branches",
    metric: "5-Branch Retail",
    cover: "/images/tomas-baking-supplies-cover.jpg",
    brief:
      "TOMAS Baking Supplies is a five-branch retailer using our multi-branch POS, inventory, and sales system to keep daily checkout and stock visibility synchronized across every location.",
    challenge:
      "Managing inventory and daily sales across five retail branches requires real-time consistency. Without centralized stock and POS workflows, reconciling branch sales and monitoring inventory across stores becomes slow and error-prone.",
    approach: [
      "Deployed a cloud-based point-of-sale and sales tracking system spanning all five retail branches.",
      "Centralized inventory and stock-management workflows for visibility across locations.",
      "Structured daily branch workflows to keep checkout and stock records consistent.",
    ],
    outcomeBody:
      "TOMAS Baking Supplies operates with unified sales and inventory management across its five retail branches, keeping stock and sales centralized in one cloud system.",
    stats: [
      { label: "Footprint", value: "5 branches" },
      { label: "System", value: "Cloud POS & inventory" },
      { label: "Product", value: "RetailCore client" },
    ],
    stack: [
      "Multi-branch retail",
      "Inventory management",
      "Sales workflows",
      "Cloud retail system",
    ],
    relatedProductName: "RetailCore",
    publishedAt: "2026-11-15",
  },
  {
    slug: "debtease-loan-management-platform",
    service: "development",
    category: "apps",
    featured: true,
    client: "Debt Ease",
    title:
      "Australian loan management application for client and financial workflows",
    type: "Fintech · Loan Management · Web Application",
    problem:
      "Managing loan balances, repayment schedules, and client financial workflows requires high accuracy and structured operational oversight.",
    solution:
      "Built an Australian loan management web application supporting client accounts, repayment tracking, and core financial workflows.",
    outcome: "Structured loan and financial workflow management",
    metric: "Loan Management App",
    cover: "/images/debtease-cover.png",
    coverFit: "contain",
    coverBackground: "light",
    brief:
      "Debt Ease is an Australian loan management application built by Swiftlyph to support clients and day-to-day financial workflows with clear, dependable account tracking.",
    challenge:
      "Financial and lending workflows leave little room for ambiguity. Teams need reliable tracking for loan records, repayment schedules, client interactions, and ongoing account administration in one structured application.",
    approach: [
      "Structured loan records, balances, and repayment schedules into a clear system of record.",
      "Built dependable financial workflow tooling to support client management and account administration.",
      "Focused on clarity, accuracy, and auditability across day-to-day operational processes.",
    ],
    outcomeBody:
      "Debt Ease has a dedicated loan management application tailored to supporting clients and managing financial workflows cleanly and reliably.",
    stats: [
      { label: "Market", value: "Australia" },
      { label: "Domain", value: "Loan management" },
      { label: "Scope", value: "Financial workflows" },
    ],
    stack: [
      "Loan management",
      "Financial workflows",
      "Client account management",
      "Web application",
    ],
    website: "https://debtease.com.au",
    publishedAt: "2026-10-13",
  },
  {
    slug: "axelis-academy-va-training",
    service: "development",
    category: "apps",
    featured: true,
    client: "Axelis Academy",
    title:
      "Online VA training platform for a structured 30-day learning journey",
    type: "Education Platform · Training · Web App",
    problem:
      "Training virtual assistants consistently over a 30-day curriculum is hard to coordinate across scattered docs and manual check-ins.",
    solution:
      "Delivered an online VA training platform guiding learners step by step through a structured 30-day learning journey.",
    outcome: "Structured 30-day online VA training experience",
    metric: "30-Day Learning Platform",
    cover: "/images/axelis-academy-cover.png",
    brief:
      "Axelis Academy is an online virtual assistant training platform built to deliver a clear, structured 30-day learning journey for trainees preparing for VA roles.",
    challenge:
      "A multi-week training program needs clear pacing, accessible lessons, and a cohesive learner experience so trainees always know what to focus on next across all 30 days.",
    approach: [
      "Built a dedicated online learning platform organized around a structured 30-day training journey.",
      "Designed clear navigation and progression so VA trainees can move smoothly through daily modules.",
      "Created a focused, maintainable web experience for delivering training content at scale.",
    ],
    outcomeBody:
      "Axelis Academy provides a purpose-built online home for its 30-day VA training curriculum, giving learners a structured path from day one to completion.",
    stats: [
      { label: "Program", value: "30-day journey" },
      { label: "Audience", value: "Virtual assistants" },
      { label: "Type", value: "Training platform" },
    ],
    stack: [
      "Training platform",
      "30-day curriculum",
      "Learner experience",
      "Web application",
    ],
    website: "https://academy.axelis.co/",
    publishedAt: "2026-11-20",
  },
  {
    slug: "buffalo-built-wyoming-design-build",
    service: "development",
    category: "apps",
    featured: true,
    client: "Buffalo Built",
    title:
      "Construction website and custom internal platform replacing Buildertrend",
    type: "Construction · Website & Internal Platform",
    problem:
      "Running a construction business across Buildertrend, QuickBooks, HubSpot, and separate tools created fragmented workflows and high software overhead.",
    solution:
      "Built both the public construction website and a custom internal management platform replacing Buildertrend and unifying workflows across QuickBooks, HubSpot, and other business tools.",
    outcome: "Unified custom platform replacing Buildertrend",
    metric: "Website + Internal ERP",
    cover: "/images/buffalo-built-cover.webp",
    brief:
      "Buffalo Built is a Wyoming design-build construction company. Swiftlyph built both its public construction website and a custom internal management platform designed to replace Buildertrend and unify business workflows involving QuickBooks, HubSpot, and other tools.",
    challenge:
      "On the public side, Buffalo Built needed a clear website for homebuyers, custom-home clients, and remodel projects. Internally, the team needed to move off Buildertrend and connect day-to-day construction workflows with QuickBooks, HubSpot, and other operational tools in one system shaped around how they work.",
    approach: [
      "Built a public construction website showcasing home models, communities, custom builds, and direct inquiry paths.",
      "Developed a custom internal management platform to replace Buildertrend around the team's actual operations.",
      "Unified internal business workflows involving QuickBooks, HubSpot, and other core company tools.",
    ],
    outcomeBody:
      "Buffalo Built pairs a clear public website with a purpose-built internal platform that replaces Buildertrend and brings their construction workflows, QuickBooks, and HubSpot processes into one place.",
    stats: [
      { label: "Location", value: "Wyoming, US" },
      { label: "Replaced", value: "Buildertrend" },
      { label: "Scope", value: "Website + Internal app" },
    ],
    stack: [
      "Construction website",
      "Internal management platform",
      "QuickBooks workflows",
      "HubSpot workflows",
    ],
    website: "https://www.buffalobuiltllc.com/",
    publishedAt: "2026-10-13",
  },
  {
    slug: "lawnops-seasonal-services",
    service: "development",
    category: "apps",
    featured: true,
    client: "LawnOps / Seasonal Services",
    title: "Field-service management platform replacing Housecall Pro",
    type: "Field-Service Platform · Operations",
    problem:
      "Off-the-shelf field-service software did not fit the scheduling, pricing, lead tracking, and reporting workflows of a year-round lawn care and landscaping business.",
    solution:
      "Developed a custom field-service management platform replacing Housecall Pro to handle scheduling, jobs, leads, pricing, and operational reporting.",
    outcome: "Custom field-service platform tailored to year-round ops",
    metric: "Field-Service Platform",
    cover: "/images/seasonal-services-cover.png",
    brief:
      "Seasonal Services is a year-round lawn care and landscaping business. Swiftlyph built LawnOps, a custom field-service management platform designed to replace Housecall Pro and support scheduling, jobs, leads, pricing, and operational reporting.",
    challenge:
      "Year-round lawn care and landscaping teams juggle recurring schedules, seasonal job types, incoming leads, custom pricing, and crew reporting. Generic field-service software forced workarounds instead of matching the business's real workflow.",
    approach: [
      "Designed and built a custom field-service management platform to replace Housecall Pro.",
      "Unified scheduling, job tracking, lead management, and service pricing in one operational workspace.",
      "Added operational reporting so the team has clear visibility into jobs and business performance across seasons.",
    ],
    outcomeBody:
      "Seasonal Services gained a purpose-built field-service platform that fits its year-round lawn care and landscaping workflows, covering scheduling, jobs, leads, pricing, and operational reporting in one system.",
    stats: [
      { label: "Industry", value: "Lawn care & landscaping" },
      { label: "Replaced", value: "Housecall Pro" },
      { label: "Scope", value: "Field-service ops" },
    ],
    stack: [
      "Field-service management",
      "Scheduling & jobs",
      "Leads & pricing",
      "Operational reporting",
    ],
    website: "https://seasonalservices365.com/",
    publishedAt: "2026-11-25",
  },

  /* ---------------------------------------------------------------- */
  /* Additional Selected Client Work                                  */
  /* ---------------------------------------------------------------- */
  {
    slug: "elite-anywhere-terminal",
    service: "development",
    category: "apps",
    client: "Elite Anywhere",
    title: "Terminal: internal operations platform for white-glove logistics",
    type: "Logistics Operations · Internal Platform",
    problem:
      "Coordinating nationwide receiving, warehousing, and white-glove delivery across locations was difficult with generic tools.",
    solution:
      "Built Terminal, a secure internal web platform tailored around receiving, warehousing, scheduling, and delivery workflows.",
    outcome: "One purpose-built system to run logistics operations",
    metric: "Logistics Ops Platform",
    cover: "/images/elite-terminal-cover.png",
    brief:
      "Elite Anywhere is a nationwide white-glove delivery and logistics company handling receiving, warehousing, delivery, and installation as one. Swiftlyph builds Terminal, its internal operations platform for day-to-day workflows across warehouses and deliveries.",
    challenge:
      "Coordinating high-value, white-glove logistics across many warehouse locations and a nationwide delivery network is complex. The team needs an internal system that reflects how the operation actually works rather than stitching together generic tools.",
    approach: [
      "Build Terminal as a secure, authenticated internal platform for the Elite Anywhere team.",
      "Model the operational workflows behind receiving, warehousing, and white-glove delivery.",
      "Design for clarity and speed for staff working across locations.",
      "Engineer the platform for reliability and ongoing growth as the operation scales.",
    ],
    outcomeBody:
      "Elite Anywhere runs Terminal, a custom internal platform built around its white-glove logistics operation instead of forcing their process into off-the-shelf software.",
    stats: [
      { label: "Client", value: "Elite Anywhere" },
      { label: "System", value: "Terminal" },
      { label: "Domain", value: "Logistics ops" },
    ],
    stack: ["Internal operations", "Logistics workflows", "Web application"],
    publishedAt: "2026-10-13",
  },
  {
    slug: "connect-nigeria-marketplace-platform",
    service: "development",
    category: "apps",
    client: "Connect Nigeria",
    title: "Marketplace platform development for Nigeria's business ecosystem",
    type: "Marketplace · Business Discovery",
    problem:
      "A broad directory of listings, jobs, events, and quote requests risked fragmenting the discovery journey for users and businesses.",
    solution:
      "Developed a unified marketplace platform combining searchable business profiles, quote requests, vendor onboarding, and editorial discovery.",
    outcome: "Unified business discovery and lead-generation platform",
    metric: "1.2M Business Records",
    cover: "https://www.connectnigeria.com/og-image.png",
    brief:
      "Connect Nigeria is a national information and business-discovery platform bringing together company listings, quote requests, jobs, events, deals, cars, real estate, and editorial content. Swiftlyph developed a modern marketplace experience connecting consumers and Nigerian businesses.",
    challenge:
      "The platform needed to organize a large and varied information ecosystem without fragmenting the user journey, supporting fast search, trusted profiles, quotes, and vendor onboarding in one place.",
    approach: [
      "Developed a responsive marketplace platform for business discovery across listings, jobs, events, deals, and services.",
      "Built searchable directory and profile experiences around categories, locations, reviews, and verification signals.",
      "Connected customer quote requests with vendor onboarding and lead-matching workflows.",
      "Integrated authentication, progressive-web-app capabilities, and existing editorial surfaces.",
    ],
    outcomeBody:
      "Connect Nigeria provides a unified digital platform where consumers move from search to trusted profiles and competing quotes while businesses manage their presence and reach new demand.",
    stats: [
      { label: "Directory", value: "1.2M records" },
      { label: "Type", value: "Marketplace" },
      { label: "Market", value: "Nigeria" },
    ],
    stack: [
      "Marketplace platform",
      "Business directory",
      "Quote matching",
      "Progressive Web App",
    ],
    website: "https://www.connectnigeria.com",
    publishedAt: "2026-07-08",
  },
  {
    slug: "jovadi-shopify-storefront",
    service: "development",
    category: "commerce",
    client: "Jovadi",
    title: "Shopify storefront development for a fine jewellery house",
    type: "Shopify · Ecommerce Storefront",
    problem:
      "Balancing luxury collection storytelling with international ecommerce flows and private consultation requests without slowing live commerce.",
    solution:
      "Refined and supported the Shopify storefront across collection presentation, international shopping flows, and consultation paths.",
    outcome: "Collection-led global storefront",
    metric: "Shopify Commerce",
    cover: "/images/jovadi-ring-cover-hq.png",
    brief:
      "Jovadi is a fine jewellery house with collection-led commerce, bespoke consultations, and an international customer base. Swiftlyph supports the Shopify storefront through theme development, experience refinements, and ongoing improvements.",
    challenge:
      "The storefront needed to balance a high-touch presentation with practical ecommerce flows across campaigns, collections, private commissions, and international markets.",
    approach: [
      "Develop and refine the Shopify theme around Jovadi's visual identity and collection-led storytelling.",
      "Improve the paths between campaign content, collections, products, and bespoke consultation requests.",
      "Support international shopping flows across markets, currencies, and language options.",
      "Ship scoped storefront enhancements and ongoing maintenance without interrupting live commerce.",
    ],
    outcomeBody:
      "Jovadi has a polished Shopify storefront supporting both direct international ecommerce and bespoke private commission inquiries.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Platform", value: "Shopify" },
      { label: "Scope", value: "Storefront support" },
    ],
    stack: ["Shopify", "Theme development", "International commerce"],
    website: "https://www.jovadi.com",
    publishedAt: "2026-06-30",
  },
  {
    slug: "dekayed-shopify-storefront",
    service: "seo",
    category: "commerce",
    client: "Dekayed",
    title:
      "Shopify storefront development and SEO for an alternative fashion brand",
    type: "Shopify · Ecommerce & SEO",
    problem:
      "A fast-moving catalog of apparel, jewellery, and limited drops needed clear product discovery and dependable international shopping flows.",
    solution:
      "Strengthened collection architecture, product variants, SEO foundations, and ongoing storefront refinements on Shopify.",
    outcome: "Global storefront for a growing catalog",
    metric: "Shopify Commerce",
    cover: "/images/dekayed-storefront.jpg",
    brief:
      "Dekayed is an alternative clothing and accessories brand built around individuality and collection-driven releases. Swiftlyph supports the Shopify storefront through theme development, merchandising refinements, and SEO.",
    challenge:
      "The storefront brings together apparel, jewellery, accessories, and limited releases in one fast-moving catalog that needs clear discovery and smooth day-to-day merchandising.",
    approach: [
      "Develop and refine the Shopify theme around Dekayed's visual identity and campaign launches.",
      "Improve collection architecture and navigation across apparel, accessories, and limited releases.",
      "Strengthen product detail, variant, cart, and conversion paths.",
      "Support international markets, SEO improvements, and ongoing storefront maintenance.",
    ],
    outcomeBody:
      "Dekayed has a flexible Shopify storefront supporting both evergreen products and collection-driven drops across international markets.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Platform", value: "Shopify" },
      { label: "Scope", value: "Storefront + SEO" },
    ],
    stack: ["Shopify", "Theme development", "Ecommerce SEO"],
    website: "https://dekayedclothing.store",
    publishedAt: "2026-07-02",
  },
  {
    slug: "wigs-com-shopify-storefront",
    service: "development",
    category: "commerce",
    client: "Wigs.com",
    title: "Shopify storefront development for an alternative hair retailer",
    type: "Shopify · Ecommerce Storefront",
    problem:
      "Shoppers comparing complex hair types, cap constructions, lengths, and colors needed a guided, approachable storefront experience.",
    solution:
      "Supported Shopify theme improvements, catalog navigation, product detail paths, and ongoing maintenance without disrupting live commerce.",
    outcome: "Guided storefront for a complex catalog",
    metric: "Shopify Commerce",
    cover:
      "https://www.wigs.com/cdn/shop/files/wigs_com_logo.svg?v=1714753364",
    coverFit: "contain",
    coverBackground: "light",
    brief:
      "Wigs.com is a specialist alternative hair retailer with a large product catalog and extensive educational content. Swiftlyph supports the Shopify storefront through development, merchandising refinements, and ongoing improvements.",
    challenge:
      "The storefront has to make a technically detailed catalog approachable while connecting shoppers with sizing guidance, consultations, and care resources.",
    approach: [
      "Develop and refine Shopify theme experiences around campaign launches and product discovery.",
      "Improve navigation and merchandising paths across departments, styles, brands, and educational resources.",
      "Strengthen product, variant, color, and cart experiences for considered purchases.",
      "Ship scoped storefront enhancements and ongoing maintenance without interrupting live commerce.",
    ],
    outcomeBody:
      "Wigs.com runs a content-rich Shopify storefront connecting a broad catalog with the educational resources customers need to buy with confidence.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Platform", value: "Shopify" },
      { label: "Scope", value: "Storefront support" },
    ],
    stack: ["Shopify", "Theme development", "Ecommerce maintenance"],
    website: "https://www.wigs.com",
    publishedAt: "2026-07-02",
  },
  {
    slug: "the-wilds-venue-wordpress-website",
    service: "development",
    category: "web",
    client: "The Wilds Venue",
    title: "Website development for a destination wedding venue",
    type: "Website · Lead Generation",
    problem:
      "Couples researching a destination venue needed an inspiring visual experience paired with clear pricing, availability, and private tour booking paths.",
    solution:
      "Refined the photography-led website structure, planning details, and inquiry flows to turn venue discovery into scheduled tours.",
    outcome: "Photo-led booking journey for a private venue",
    metric: "Lead Generation",
    cover: "/images/the-wilds-venue-cover.png",
    brief:
      "The Wilds is a destination wedding and event venue set on 125 private acres in Brown County, Indiana. Swiftlyph supports its website through development, content presentation, and lead-generation refinements.",
    challenge:
      "The website needs to turn an image-led venue search into a clear booking decision with accessible pricing, amenities, availability, and tour scheduling.",
    approach: [
      "Develop and refine the website around The Wilds' photography-led editorial identity.",
      "Organize wedding details, amenities, investment, availability, and planning resources clearly.",
      "Strengthen conversion journeys from venue inspiration through private tour inquiries.",
      "Support content updates, performance improvements, and ongoing maintenance.",
    ],
    outcomeBody:
      "The Wilds has a content-rich website presenting the property with visual depth while guiding couples cleanly from inspiration to tour inquiry.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Focus", value: "Booking journey" },
      { label: "Scope", value: "Website support" },
    ],
    stack: ["Website development", "Lead capture", "Ongoing maintenance"],
    website: "https://thewildsvenue.com",
    publishedAt: "2026-07-02",
  },
  {
    slug: "healthnile-seo-content-platform",
    service: "content",
    category: "web",
    client: "Healthnile",
    title: "SEO and content platform development for a wellness publisher",
    type: "SEO · Content Publishing",
    problem:
      "A growing health and wellness library needed coherent topic architecture, clean reading templates, and technical SEO to sustain organic discovery.",
    solution:
      "Supported SEO strategy, structured article templates, taxonomy, and scalable publishing workflows across the content library.",
    outcome: "Search-led wellness publishing platform",
    metric: "Organic Growth",
    cover: "/images/healthnile-cover-hq.png",
    brief:
      "Healthnile is a digital health and wellness publisher covering nutrition, fitness, and general health. Swiftlyph supports the platform through SEO strategy, content production, and publishing development.",
    challenge:
      "Health content must serve search intent clearly while remaining structured, readable, and maintainable across a broad wellness library.",
    approach: [
      "Shape keyword, topic, and category architecture around real wellness questions.",
      "Produce and optimize readable articles with clear headings and internal links.",
      "Develop and refine publishing templates, taxonomy, and technical SEO foundations.",
      "Support ongoing updates, performance improvements, and search measurement.",
    ],
    outcomeBody:
      "Healthnile operates a search-led publishing platform organizing a wide wellness library into clear categories and accessible article journeys.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Focus", value: "Publishing & SEO" },
      { label: "Scope", value: "SEO + content" },
    ],
    stack: ["Technical SEO", "Content strategy", "Publishing platform"],
    website: "https://healthnile.com",
    publishedAt: "2026-07-02",
  },
  {
    slug: "symptomsweb-astro-content-platform",
    service: "content",
    category: "web",
    client: "SymptomsWeb",
    title: "Static publishing rebuild for a large health content library",
    type: "Publishing · Technical SEO",
    problem:
      "Serving 1,800+ health articles and archive pages required faster page delivery without breaking established URLs or search rankings.",
    solution:
      "Rebuilt the publication on a fast static architecture while preserving URL structures, metadata, structured data, and discovery flows.",
    outcome: "Fast static publishing platform for a large health library",
    metric: "1,800+ Indexed URLs",
    cover: "/images/symptomsweb-cover-hq.png",
    brief:
      "SymptomsWeb is a health information publisher offering plain-language guides. Swiftlyph developed a fast static publishing frontend preserving a large content library while improving speed and technical SEO.",
    challenge:
      "The platform needed to serve more than a thousand content and archive URLs without disrupting established browsing patterns, metadata, or search discoverability.",
    approach: [
      "Rebuilt the publication frontend with reusable layouts for articles, archives, authors, and search.",
      "Preserved established URLs, metadata, pagination, canonical links, and structured data.",
      "Kept media delivery, analytics, and editorial components lightweight and maintainable.",
    ],
    outcomeBody:
      "SymptomsWeb runs as a fast statically rendered publication serving more than 1,800 sitemap URLs with consistent editorial structure and strong technical SEO foundations.",
    stats: [
      { label: "Library", value: "1,800+ URLs" },
      { label: "Architecture", value: "Static publishing" },
      { label: "Scope", value: "Build + SEO" },
    ],
    stack: ["Static web publishing", "Technical SEO", "Structured data"],
    website: "https://symptomsweb.com",
    publishedAt: "2026-07-03",
  },
  {
    slug: "dogfix-astro-content-platform",
    service: "content",
    category: "web",
    client: "Dogfix.com",
    title: "Static publishing platform for a dog care publisher",
    type: "Publishing · Technical SEO",
    problem:
      "Hundreds of existing dog care articles and archives needed faster load performance and easier maintenance without losing search continuity.",
    solution:
      "Built a lightweight static publishing experience preserving URL structure, categories, search, and sitemap coverage across 900+ URLs.",
    outcome: "Fast publishing platform for practical dog care content",
    metric: "900+ Indexed URLs",
    cover: "/images/dogfix-homepage-hero.jpg",
    brief:
      "Dogfix.com is an educational publisher covering dog care, nutrition, breeds, and training. Swiftlyph built a fast static publishing frontend making a large library quicker to browse and easier to maintain.",
    challenge:
      "The publication needed to modernize frontend performance while preserving hundreds of established article URLs, archive pages, and search foundations.",
    approach: [
      "Built reusable templates for the homepage, articles, categories, search, and policy pages.",
      "Preserved established URL structures, metadata, pagination, and sitemap coverage.",
      "Created responsive editorial components for consistent reading across devices.",
    ],
    outcomeBody:
      "Dogfix.com runs as a lightweight static publication serving more than 900 sitemap URLs with fast media delivery and dependable search foundations.",
    stats: [
      { label: "Library", value: "900+ URLs" },
      { label: "Architecture", value: "Static publishing" },
      { label: "Scope", value: "Build + SEO" },
    ],
    stack: ["Static web publishing", "Technical SEO", "Editorial templates"],
    website: "https://dogfix.com",
    publishedAt: "2026-07-03",
  },
  {
    slug: "carolina-fine-foods-astro-website",
    service: "seo",
    category: "web",
    client: "Carolina Fine Foods",
    title: "Fast, story-led website for a family-owned Southern restaurant",
    type: "Website · Local SEO",
    problem:
      "A long-running local restaurant needed a fast online home that captured its family heritage while making hours, menus, and ordering effortless.",
    solution:
      "Built a focused six-page restaurant website with local-search foundations, structured menu and location data, and mobile-friendly actions.",
    outcome: "Story-led restaurant site built for local discovery",
    metric: "6-Page Website",
    cover: "/images/carolina-fine-foods-cover-clear.jpg",
    brief:
      "Carolina Fine Foods is a family-owned restaurant serving Simpsonville, South Carolina since 1983. Swiftlyph built a fast, story-led website bringing its hospitality online alongside clear menus, ordering, and visit info.",
    challenge:
      "The site needed to reflect decades of family warmth while giving guests direct mobile access to hours, directions, menus, private dining, and ordering.",
    approach: [
      "Built a six-page website with dedicated routes for the story, menu, gallery, reviews, private dining, and visit details.",
      "Implemented local-search foundations with page metadata, canonical URLs, sitemaps, and structured restaurant data.",
      "Optimized delivery with responsive imagery and fast static rendering.",
    ],
    outcomeBody:
      "Carolina Fine Foods has a fast digital home connecting its family history with the practical actions guests need before visiting or ordering.",
    stats: [
      { label: "Pages", value: "6" },
      { label: "Focus", value: "Local discovery" },
      { label: "Scope", value: "Build + local SEO" },
    ],
    stack: ["Website development", "Local SEO", "Structured data"],
    website: "https://www.cffsimpsonville.com",
    publishedAt: "2026-07-06",
  },
  {
    slug: "archant-shopify-maintenance",
    service: "development",
    category: "commerce",
    client: "Archant",
    title: "Shopify maintenance and custom app extensions for a design brand",
    type: "Shopify · Maintenance & Custom Apps",
    problem:
      "An established design commerce storefront required ongoing technical improvements and custom Shopify app functionality without disrupting live orders.",
    solution:
      "Provided steady Shopify maintenance, targeted frontend/backend refinements, and custom app extensions tailored to commerce operations.",
    outcome: "Reliable ongoing ecommerce improvements",
    metric: "Shopify Support",
    cover: "/images/archant-homepage.jpg",
    brief:
      "Archant is an Australia-based design commerce brand with an established Shopify storefront. Swiftlyph supports the existing store through maintenance, targeted improvements, and custom app work.",
    challenge:
      "Supporting product discovery, trade accounts, and live conversion flows requires careful incremental work without interrupting customers or store operations.",
    approach: [
      "Maintain and improve the existing Shopify theme and app surface without unnecessary rebuilds.",
      "Ship scoped frontend and backend improvements around real commerce workflows.",
      "Build custom Shopify app functionality where standard configuration falls short.",
    ],
    outcomeBody:
      "Archant has a dependable technical partner keeping its live Shopify storefront stable while extending it where business workflows require custom capabilities.",
    stats: [
      { label: "Engagement", value: "Ongoing" },
      { label: "Platform", value: "Shopify" },
      { label: "Scope", value: "Maintenance + apps" },
    ],
    stack: ["Shopify", "Custom Shopify apps", "Ecommerce maintenance"],
    website: "https://www.archant.com.au",
    publishedAt: "2026-06-25",
  },
  {
    slug: "crateonscene-mvp",
    service: "development",
    category: "apps",
    client: "CrateOnScene",
    title: "MVP build for a car event discovery platform",
    type: "MVP · Product Build",
    problem:
      "Turning a multi-role automotive event discovery concept into a live public platform required focused MVP scoping and rapid execution.",
    solution:
      "Shaped, built, and deployed the public event-discovery MVP with role-specific onboarding, followed by post-launch iterations.",
    outcome: "From ideation to live event-discovery MVP",
    metric: "MVP Launched",
    cover: "/images/crateos-logo.png",
    coverFit: "contain",
    brief:
      "CrateOnScene is a car-event discovery platform for spectators, drivers, event producers, and automotive businesses. Swiftlyph took the product from initial concept through MVP launch and continued post-launch support.",
    challenge:
      "Moving quickly from concept to a live platform while supporting event listings, business profiles, and role-specific onboarding without overbuilding.",
    approach: [
      "Shaped the initial concept into a focused, buildable MVP launch scope.",
      "Built and deployed public event discovery with listings, featured spotlights, and location context.",
      "Implemented account flows and role-specific paths for spectators, drivers, businesses, and producers.",
      "Continued post-launch development with new features, fixes, and UX refinements.",
    ],
    outcomeBody:
      "CrateOnScene launched as a live MVP with a public automotive event directory and ongoing feature improvements informed by real usage.",
    stats: [
      { label: "Stage", value: "MVP to live" },
      { label: "Scope", value: "Build + support" },
      { label: "Domain", value: "Event discovery" },
    ],
    stack: ["MVP delivery", "Full-stack web app", "Role-based onboarding"],
    website: "https://crateonscene.com",
    publishedAt: "2026-06-25",
  },
];
