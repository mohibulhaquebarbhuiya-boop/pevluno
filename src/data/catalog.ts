import type { LucideIcon } from "lucide-react";
import {
  Thermometer,
  Stethoscope,
  Droplets,
  Home,
  Sparkles,
  Building2,
  Briefcase,
  Megaphone,
  FolderKanban,
  FileText,
  Layers,
  Wrench,
  Globe,
  Workflow,
  BookOpen,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import type { ActionDestinationKey } from "@/config/site";

export type PlatformPillarId =
  | "digital-products"
  | "software-saas"
  | "digital-services";

export type CategorySlug =
  | "digital-products"
  | "hvac"
  | "website-web-design"
  | "dental"
  | "plumbing"
  | "roofing"
  | "cleaning"
  | "real-estate"
  | "other-local-services"
  | "ai-marketing-workflows"
  | "business-templates";

export interface CatalogPillarDefinition {
  id: PlatformPillarId;
  name: string;
  shortLabel: string;
  description: string;
  status: "Active" | "Coming Soon";
  icon: LucideIcon;
}

export type CategoryGroup = "service" | "industry";

export interface CategoryServiceOffering {
  id: string;
  slug: string;
  name: string;
  pillarLabel: string;
  summary: string;
  overview: string;
  scopePoints: string[];
}

export interface DigitalProductGroup {
  id: string;
  slug: string;
  name: string;
  status: "Active" | "Coming Soon";
  summary: string;
  icon: LucideIcon;
  ctaLabel: string;
  ctaHref: string;
}

export interface CatalogCategory {
  id: CategorySlug;
  slug: CategorySlug;
  name: string;
  categoryGroup: CategoryGroup;
  summary: string;
  overview: string;
  status: "Active" | "Coming Soon";
  badgeLabel?: string;
  ctaLabel?: string;
  ctaHref?: string;
  icon: LucideIcon;
  plannedTracks: string[];
  services?: CategoryServiceOffering[];
  productGroups?: DigitalProductGroup[];
}

export interface ProductContentModule {
  id: string;
  label: string;
  title: string;
  description: string;
  bulletPoints: string[];
  inputNote?: string;
  outputNote?: string;
}

export interface ProductFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  pillar: PlatformPillarId;
  pillarLabel: string;
  categorySlug: CategorySlug;
  categoryName: string;
  status: "Available" | "Coming Soon";
  priceLabel: string;
  priceType: "Free" | "One-Time" | "Coming Soon";
  shortDescription: string;
  fullDescription: string;
  whoItIsFor: {
    title: string;
    description: string;
  }[];
  whatsIncludedSummary: string[];
  contentsTitle: string;
  contentsSubtitle: string;
  contentModules: ProductContentModule[];
  ctaLabel: string;
  ctaDescription: string;
  accessSectionTitle?: string;
  actionDestinationKey: ActionDestinationKey;
  placeholderDestinationNote: string;
  faqs: ProductFaqItem[];
  featured: boolean;
}

export interface UpcomingPillarPreview {
  id: string;
  title: string;
  pillar: PlatformPillarId;
  pillarLabel: string;
  status: "Coming Soon";
  description: string;
  plannedScope: string[];
}

export const CATALOG_PILLARS: CatalogPillarDefinition[] = [
  {
    id: "digital-products",
    name: "Digital Products",
    shortLabel: "Digital Products",
    description:
      "Downloadable workflow guides, SOP templates, and structured AI prompt resources designed for repeatable business execution.",
    status: "Active",
    icon: FileText,
  },
  {
    id: "software-saas",
    name: "Software & SaaS",
    shortLabel: "Software & SaaS",
    description:
      "Browser-based utilities and lightweight cloud applications planned across upcoming platform phases.",
    status: "Coming Soon",
    icon: Layers,
  },
  {
    id: "digital-services",
    name: "Digital Services",
    shortLabel: "Digital Services",
    description:
      "Complimentary marketing checkups, workflow configuration, and structured setup services aligned with the platform catalog.",
    status: "Active",
    icon: Wrench,
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "website-web-design",
    slug: "website-web-design",
    name: "Website & Web Design",
    categoryGroup: "service",
    summary:
      "Website creation, website redesign, landing page creation, website maintenance, and conversion optimization services.",
    overview:
      `A core service category of ${brandConfig.name} providing website creation, website redesign, landing page creation, ongoing website maintenance, and website conversion optimization for modern businesses.`,
    status: "Active",
    icon: Globe,
    plannedTracks: [
      "Business website creation and full-site redesigns",
      "Focused landing page creation for offers and campaigns",
      "Ongoing website maintenance and conversion optimization",
    ],
    services: [
      {
        id: "website-creation",
        slug: "website-creation",
        name: "Website Creation",
        pillarLabel: "Digital Service",
        summary:
          "Structured multi-page business websites designed for clarity, mobile usability, and straightforward navigation.",
        overview:
          "Website creation service focused on clean multi-page architecture, responsive desktop and mobile layouts, clear typography, and foundational SEO setup.",
        scopePoints: [
          "Core service and information page structure",
          "Responsive desktop and mobile layout",
          "Foundational page titles and metadata setup",
        ],
      },
      {
        id: "website-redesign",
        slug: "website-redesign",
        name: "Website Redesign",
        pillarLabel: "Digital Service",
        summary:
          "Modernizing existing websites with consistent typography, cleaner page hierarchy, and improved mobile layout.",
        overview:
          "Website redesign service for updating existing websites into cohesive, structured, and easy-to-navigate digital storefronts.",
        scopePoints: [
          "Visual hierarchy and layout modernization",
          "Navigation and content structure cleanup",
          "Cross-device responsiveness improvements",
        ],
      },
      {
        id: "landing-page-creation",
        slug: "landing-page-creation",
        name: "Landing Page Creation",
        pillarLabel: "Digital Service",
        summary:
          "Purpose-built landing pages structured around a single offer, product, or service inquiry path.",
        overview:
          "Landing page creation service focused on clear messaging hierarchy, readable section layout, and direct calls to action.",
        scopePoints: [
          "Single-offer page structure and section flow",
          "Clear call-to-action placement",
          "Mobile-ready layout and readability review",
        ],
      },
      {
        id: "website-maintenance",
        slug: "website-maintenance",
        name: "Website Maintenance",
        pillarLabel: "Digital Service",
        summary:
          "Routine site updates, content adjustments, link checks, and ongoing technical upkeep.",
        overview:
          "Website maintenance service for keeping published websites accurate, functional, and free of broken links or layout regressions.",
        scopePoints: [
          "Periodic content and page updates",
          "Broken link and navigation checks",
          "Ongoing layout and responsiveness checks",
        ],
      },
      {
        id: "website-conversion-optimization",
        slug: "website-conversion-optimization",
        name: "Website Conversion Optimization",
        pillarLabel: "Digital Service",
        summary:
          "Practical usability, messaging clarity, and call-to-action refinements to reduce visitor friction.",
        overview:
          "Website conversion optimization service focused on improving page clarity, navigation flow, and inquiry path visibility across key business pages.",
        scopePoints: [
          "Above-the-fold clarity and CTA placement review",
          "Navigation and user-flow friction reduction",
          "Mobile usability and readability refinements",
        ],
      },
    ],
  },
  {
    id: "digital-products",
    slug: "digital-products",
    name: "Digital Products",
    categoryGroup: "service",
    summary:
      "Practical, ready-to-use AI workflows, marketing templates, business documents, prompt packs, and playbooks for businesses and marketers.",
    overview:
      `A top-level business category of ${brandConfig.name} offering practical, ready-to-use digital resources for businesses and marketers—organized across scalable product groups separate from web design services and industry niches.`,
    status: "Active",
    icon: FileText,
    plannedTracks: [
      "AI marketing workflows and structured prompt packs",
      "Marketing templates, swipe files, and business documents",
      "Repeatable marketing and business playbooks",
    ],
    productGroups: [
      {
        id: "ai-marketing-workflows-group",
        slug: "ai-marketing-workflows",
        name: "AI Marketing Workflows",
        status: "Active",
        summary:
          "Structured AI-assisted marketing workflows built to simplify recurring local visibility, campaign tasks, and lead follow-up.",
        icon: Workflow,
        ctaLabel: "View Products",
        ctaHref: "/categories/digital-products#active-digital-products",
      },
      {
        id: "marketing-templates-swipe-files",
        slug: "marketing-templates-swipe-files",
        name: "Marketing Templates & Swipe Files",
        status: "Coming Soon",
        summary:
          "Reusable messaging frameworks, outreach templates, and campaign swipe files structured for everyday marketing execution.",
        icon: Megaphone,
        ctaLabel: "Explore Products",
        ctaHref: "/products",
      },
      {
        id: "business-templates-documents",
        slug: "business-templates-documents",
        name: "Business Templates & Documents",
        status: "Coming Soon",
        summary:
          "Standard operating procedures, client intake sheets, onboarding checklists, and practical operational documents.",
        icon: FolderKanban,
        ctaLabel: "Explore Products",
        ctaHref: "/products",
      },
      {
        id: "prompt-packs-ai-resources",
        slug: "prompt-packs-ai-resources",
        name: "Prompt Packs & AI Resources",
        status: "Coming Soon",
        summary:
          "Organized prompt libraries and plain-English AI reference guides designed for consistent results across standard AI tools.",
        icon: Sparkles,
        ctaLabel: "Explore Products",
        ctaHref: "/products",
      },
      {
        id: "marketing-business-playbooks",
        slug: "marketing-business-playbooks",
        name: "Marketing & Business Playbooks",
        status: "Coming Soon",
        summary:
          "Step-by-step operational playbooks covering repeatable marketing routines and structured business workflows.",
        icon: BookOpen,
        ctaLabel: "Explore Products",
        ctaHref: "/products",
      },
    ],
  },
  {
    id: "ai-marketing-workflows",
    slug: "ai-marketing-workflows",
    name: "AI Marketing & Workflows",
    categoryGroup: "service",
    summary:
      "Reusable campaign structures, prompt systems, and marketing workflow packs.",
    overview:
      "Upcoming cross-industry AI marketing frameworks, prompt libraries, and structured communication workflows.",
    status: "Active",
    badgeLabel: "Active",
    ctaLabel: "Explore AI Workflows",
    ctaHref: "/categories/digital-products#active-digital-products",
    icon: Megaphone,
    plannedTracks: [
      "Multi-channel campaign briefing and copy templates",
      "Lead follow-up and nurture workflow blueprints",
      "Structured prompt libraries for everyday marketing tasks",
    ],
  },
  {
    id: "business-templates",
    slug: "business-templates",
    name: "Business Templates",
    categoryGroup: "service",
    summary:
      "Core SOP manuals, proposal sheets, onboarding docs, and planning frameworks.",
    overview:
      "Upcoming industry-agnostic business templates built to standardize documentation, client onboarding, and team operations.",
    status: "Coming Soon",
    icon: FolderKanban,
    plannedTracks: [
      "Standard Operating Procedure (SOP) document kits",
      "Client intake, proposal, and project handoff packs",
      "Operational planning and review templates",
    ],
  },
  {
    id: "hvac",
    slug: "hvac",
    name: "HVAC",
    categoryGroup: "industry",
    summary:
      "Active marketing workflows and practical digital resources tailored for heating and cooling businesses.",
    overview:
      `HVAC is the first active industry category inside the multi-niche ${brandConfig.name} catalog. The resources here focus on practical, plain-English AI marketing workflows that help U.S. HVAC companies handle recurring local visibility and lead follow-up tasks without agency retainers.`,
    status: "Active",
    icon: Thermometer,
    plannedTracks: [
      "AI-assisted Google Business Profile and local messaging workflows",
      "Structured new lead and estimate follow-up sequences",
      "Seasonal heating and cooling campaign planning frameworks",
    ],
  },
  {
    id: "dental",
    slug: "dental",
    name: "Dental",
    categoryGroup: "industry",
    summary:
      "Patient intake systems, front-desk SOPs, and follow-up workflows.",
    overview:
      "Upcoming digital resources and workflow packs tailored to dental practices and front-desk operations.",
    status: "Coming Soon",
    icon: Stethoscope,
    plannedTracks: [
      "New patient intake and appointment reminder templates",
      "Front-desk communication checklists and SOP frameworks",
      "Local visibility messaging workflows for dental offices",
    ],
  },
  {
    id: "plumbing",
    slug: "plumbing",
    name: "Plumbing",
    categoryGroup: "industry",
    summary:
      "Service call checklists, estimate templates, and customer follow-up kits.",
    overview:
      "Upcoming operational templates and marketing workflows structured for residential and commercial plumbing teams.",
    status: "Coming Soon",
    icon: Droplets,
    plannedTracks: [
      "Dispatch and service-call communication templates",
      "Estimate follow-up and post-service check-in sequences",
      "Local profile update workflows for plumbing services",
    ],
  },
  {
    id: "roofing",
    slug: "roofing",
    name: "Roofing",
    categoryGroup: "industry",
    summary:
      "Inspection documentation, proposal packs, and project tracking tools.",
    overview:
      "Upcoming digital kits and structured customer communication workflows designed for roofing contractors.",
    status: "Coming Soon",
    icon: Home,
    plannedTracks: [
      "Inspection summary and homeowner proposal templates",
      "Estimate follow-up and seasonal outreach workflows",
      "Project milestone communication checklists",
    ],
  },
  {
    id: "cleaning",
    slug: "cleaning",
    name: "Cleaning",
    categoryGroup: "industry",
    summary:
      "Recurring schedule frameworks, quality checklists, and onboarding kits.",
    overview:
      "Upcoming workflow packs and SOP templates for residential and commercial cleaning companies.",
    status: "Coming Soon",
    icon: Sparkles,
    plannedTracks: [
      "Client onboarding and walkthrough inspection checklists",
      "Recurring service reminder and retention messaging",
      "Team quality-assurance SOP templates",
    ],
  },
  {
    id: "real-estate",
    slug: "real-estate",
    name: "Real Estate",
    categoryGroup: "industry",
    summary:
      "Listing coordination workflows, client check-ins, and follow-up packs.",
    overview:
      "Upcoming structured workflows and documentation templates for real estate professionals and transaction teams.",
    status: "Coming Soon",
    icon: Building2,
    plannedTracks: [
      "Listing preparation and launch checklists",
      "Buyer and seller inquiry follow-up workflows",
      "Property description and local update templates",
    ],
  },
  {
    id: "other-local-services",
    slug: "other-local-services",
    name: "Other Local Services",
    categoryGroup: "industry",
    summary:
      "Adaptable intake, local visibility, and follow-up frameworks for service trades.",
    overview:
      "Upcoming general-purpose digital products and workflows adaptable across electrical, landscaping, pest control, and other local service businesses.",
    status: "Coming Soon",
    icon: Briefcase,
    plannedTracks: [
      "Cross-trade customer intake and quote follow-up packs",
      "Local service profile and review-response templates",
      "Repeatable office and field handoff SOP kits",
    ],
  },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "free-hvac-workflows",
    slug: "2-free-ai-marketing-workflows-for-hvac-companies",
    name: "2 Free AI Marketing Workflows for HVAC Companies",
    pillar: "digital-products",
    pillarLabel: "Digital Product",
    categorySlug: "hvac",
    categoryName: "HVAC",
    status: "Available",
    priceLabel: "Free",
    priceType: "Free",
    shortDescription:
      "A practical starter resource containing two ready-to-use AI marketing workflows for HVAC businesses: GBP Content and New Lead Follow-Up.",
    fullDescription:
      "A focused starter resource for U.S. HVAC companies that want to test structured AI workflows on everyday marketing tasks at zero cost. Includes step-by-step instructions in plain American English for GBP Content and New Lead Follow-Up.",
    whoItIsFor: [
      {
        title: "HVAC Contractors & Owner-Operators",
        description:
          "Owners balancing fieldwork and office tasks who want a straightforward way to draft local updates and lead replies.",
      },
      {
        title: "Office Staff & Coordinators",
        description:
          "Team members responsible for keeping business profiles active and responding consistently to new customer inquiries.",
      },
      {
        title: "Teams Testing AI Workflows",
        description:
          "HVAC businesses that want to evaluate a structured workflow format before moving to the full 15-workflow collection.",
      },
    ],
    whatsIncludedSummary: [
      "Workflow 01: GBP Content",
      "Workflow 02: New Lead Follow-Up",
      "Written in plain American English",
      "Step-by-step instructions compatible with standard AI chat tools",
    ],
    contentsTitle: "What Is Included",
    contentsSubtitle:
      "Two focused workflows built around everyday HVAC marketing tasks.",
    contentModules: [
      {
        id: "gbp-content",
        label: "Workflow 01",
        title: "GBP Content",
        description:
          "Helps an HVAC company draft clear, relevant Google Business Profile posts, service updates, and local seasonal descriptions without starting from a blank page.",
        bulletPoints: [
          "Drafting regular Google Business Profile updates for heating, cooling, and maintenance services",
          "Highlighting local service areas and seasonal checkups clearly",
          "Keeping business profile messaging consistent and professional",
        ],
        inputNote:
          "Your company name, city or service area, and the HVAC service or seasonal topic to highlight.",
        outputNote:
          "Ready-to-review Google Business Profile update copy you can edit and publish directly.",
      },
      {
        id: "new-lead-follow-up",
        label: "Workflow 02",
        title: "New Lead Follow-Up",
        description:
          "Helps an HVAC team write polite, timely follow-up messages for estimate requests, missed calls, or website inquiries so fewer leads go cold.",
        bulletPoints: [
          "Responding clearly to new service or replacement inquiries",
          "Structuring helpful follow-up texts or emails without sounding pushy",
          "Supporting a consistent follow-up habit across office or dispatch staff",
        ],
        inputNote:
          "Customer inquiry type (repair, tune-up, estimate), urgency, and preferred booking next step.",
        outputNote:
          "Clear, customizable follow-up message drafts for SMS or email outreach.",
      },
    ],
    ctaLabel: "Access Free Workflows",
    ctaDescription:
      "Retrieve the two-workflow starter resource for your HVAC team once the external delivery destination is connected.",
    actionDestinationKey: "FREE_HVAC_WORKFLOWS_URL",
    placeholderDestinationNote:
      "Access Destination Placeholder: Configure NEXT_PUBLIC_FREE_HVAC_WORKFLOWS_URL (or FREE_HVAC_WORKFLOWS_URL in src/config/site.ts) to connect your live digital download or delivery link.",
    faqs: [
      {
        id: "free-contents",
        question:
          "What is included in 2 Free AI Marketing Workflows for HVAC Companies?",
        answer:
          "It includes two structured workflows: (1) GBP Content for drafting Google Business Profile updates, and (2) New Lead Follow-Up for writing clear follow-up messages to new customer inquiries.",
      },
      {
        id: "free-ai-experience",
        question: "Do I need advanced AI experience to use these workflows?",
        answer:
          "No. Both workflows are written in plain American English with step-by-step instructions so a business owner or office team member can enter basic company details in standard AI chat tools.",
      },
      {
        id: "free-access-status",
        question: "How do I access the free workflows right now?",
        answer:
          "This page uses a configurable destination slot in src/config/site.ts. Once the live delivery link is configured, the access button routes directly to that destination.",
      },
    ],
    featured: true,
  },
  {
    id: "paid-hvac-workflows",
    slug: "15-ai-marketing-workflows-for-hvac-companies",
    name: "15 AI Marketing Workflows for HVAC Companies",
    pillar: "digital-products",
    pillarLabel: "Digital Product",
    categorySlug: "hvac",
    categoryName: "HVAC",
    status: "Available",
    priceLabel: "$9",
    priceType: "One-Time",
    shortDescription:
      "A practical collection of 15 AI-assisted marketing workflows designed to help HVAC businesses organize and speed up recurring marketing tasks.",
    fullDescription:
      "A standalone $9 digital product containing 15 structured AI-assisted marketing workflows built specifically for U.S. HVAC companies. Designed for owner-operators and small teams who want repeatable processes in plain American English without recurring software subscriptions or agency retainers.",
    whoItIsFor: [
      {
        title: "HVAC Contractors & Owner-Operators",
        description:
          "Contractors managing fieldwork and customer service who need fast, repeatable marketing workflows.",
      },
      {
        title: "Small & Medium HVAC Businesses",
        description:
          "Local heating and cooling teams handling marketing in-house without an outside agency.",
      },
      {
        title: "Office Managers & Marketing Beginners",
        description:
          "Staff responsible for profile updates, quote follow-ups, and seasonal homeowner communication.",
      },
    ],
    whatsIncludedSummary: [
      "15 structured AI-assisted marketing workflows for HVAC companies",
      "Built for local visibility, lead response, and seasonal tasks",
      "Works with standard AI chat tools",
      "One-time $9 digital product (not a recurring SaaS subscription)",
    ],
    contentsTitle: "What Is Included",
    contentsSubtitle:
      "15 workflows organized across three core HVAC marketing focus areas.",
    contentModules: [
      {
        id: "local-visibility-messaging",
        label: "Focus Area 01",
        title: "Local Visibility & Profile Messaging",
        description:
          "Workflows focused on keeping local business listings, service descriptions, and community updates clear and current.",
        bulletPoints: [
          "Local business profile updates and service highlights",
          "Seasonal heating and cooling service announcements",
          "Clear explanations of core residential and light commercial services",
        ],
      },
      {
        id: "lead-followup-comms",
        label: "Focus Area 02",
        title: "Lead Follow-Up & Customer Communication",
        description:
          "Workflows designed to help your team reply clearly to inquiries, quote requests, and post-service customer touchpoints.",
        bulletPoints: [
          "Structured responses for new service and estimate leads",
          "Polite check-ins on open estimates or seasonal tune-ups",
          "Professional responses to customer feedback and reviews",
        ],
      },
      {
        id: "seasonal-campaign-planning",
        label: "Focus Area 03",
        title: "Seasonal Campaigns & Content Planning",
        description:
          "Workflows to organize recurring marketing tasks around spring cooling prep, fall heating readiness, and everyday visibility.",
        bulletPoints: [
          "Structuring seasonal maintenance reminders and service offers",
          "Drafting straightforward website, email, and social service posts",
          "Turning common customer questions into helpful educational content",
        ],
      },
    ],
    ctaLabel: "Get 15 Workflows — $9",
    ctaDescription:
      "One-time $9 digital product. Payment is securely processed via PayPal.",
    accessSectionTitle: "Get Your 15 HVAC AI Workflows",
    actionDestinationKey: "PAID_HVAC_WORKFLOWS_URL",
    placeholderDestinationNote:
      "PayPal Checkout Link ($9 One-Time): Configure NEXT_PUBLIC_PAID_HVAC_WORKFLOWS_URL (or PAID_HVAC_WORKFLOWS_URL in src/config/site.ts) to connect the PayPal checkout URL.",
    faqs: [
      {
        id: "paid-cost",
        question:
          "How much does 15 AI Marketing Workflows for HVAC Companies cost?",
        answer:
          "It is priced at $9 USD as a one-time digital product purchase with no ongoing subscription fees.",
      },
      {
        id: "paid-vs-saas",
        question:
          "Is this the same as a recurring SaaS marketing platform?",
        answer:
          "No. 15 AI Marketing Workflows for HVAC Companies ($9) is a standalone one-time digital product rather than a recurring SaaS subscription.",
      },
      {
        id: "paid-checkout-status",
        question: "How is purchase handled?",
        answer:
          "Payment is securely processed via PayPal when you click the purchase button above. No payment details are collected or stored on this website.",
      },
    ],
    featured: true,
  },
  {
    id: "free-website-marketing-checkup",
    slug: "free-website-and-online-marketing-checkup",
    name: "Free Website & Online Marketing Checkup",
    pillar: "digital-services",
    pillarLabel: "Digital Service",
    categorySlug: "hvac",
    categoryName: "HVAC",
    status: "Available",
    priceLabel: "Free",
    priceType: "Free",
    shortDescription:
      "A complimentary review of your website and online presence to identify practical presentation, mobile usability, visibility, and conversion improvements.",
    fullDescription:
      "A complimentary website and online marketing review for HVAC and local service businesses. Focuses on practical improvements across website presentation, mobile experience, basic online visibility, local marketing presence, conversion opportunities, and common digital marketing friction points.",
    whoItIsFor: [
      {
        title: "HVAC Owners & Operators",
        description:
          "Businesses wanting an honest, practical review of how their current website and local presence look to prospective customers.",
      },
      {
        title: "Teams Updating Their Website",
        description:
          "Service companies preparing to improve service clarity, mobile tap-to-call usability, or inquiry conversion paths.",
      },
      {
        title: "In-House Office & Marketing Staff",
        description:
          "Teams looking for a prioritized list of straightforward usability and local visibility adjustments.",
      },
    ],
    whatsIncludedSummary: [
      "Website Presentation & Mobile Experience review",
      "Basic Online Visibility & Local Marketing Presence check",
      "Conversion Opportunities & common digital marketing issues",
      "Complimentary free service offer (no obligation)",
    ],
    contentsTitle: "What the Checkup Reviews",
    contentsSubtitle:
      "Six practical areas evaluated during the complimentary website and online marketing checkup.",
    contentModules: [
      {
        id: "presentation-and-mobile",
        label: "Review Areas 01–02",
        title: "Website Presentation & Mobile Experience",
        description:
          "Evaluates how clearly your services are communicated and how easily mobile visitors can navigate and contact you.",
        bulletPoints: [
          "Website Presentation: Clarity of your services, service area messaging, and first-impression trust signals",
          "Mobile Experience: How easily visitors on a phone can read your page, tap to call, or request service",
        ],
      },
      {
        id: "visibility-and-local",
        label: "Review Areas 03–04",
        title: "Basic Online Visibility & Local Presence",
        description:
          "Reviews foundational search alignment and consistency across your local online footprint.",
        bulletPoints: [
          "Basic Online Visibility: Foundational page titles, headings, and service information alignment",
          "Local Marketing Presence: Consistency between website service details and how local customers discover you",
        ],
      },
      {
        id: "conversion-and-issues",
        label: "Review Areas 05–06",
        title: "Conversion Opportunities & Marketing Friction",
        description:
          "Identifies straightforward adjustments to make it easier for prospective customers to take the next step.",
        bulletPoints: [
          "Conversion Opportunities: Placement and clarity of phone numbers, contact options, and inquiry paths",
          "Basic Digital Marketing Issues: Common friction points such as unclear calls to action or missing next steps",
        ],
      },
    ],
    ctaLabel: "Request Your Free Checkup",
    ctaDescription:
      "Request the complimentary Website & Online Marketing Checkup once the external intake destination is connected.",
    actionDestinationKey: "CHECKUP_URL",
    placeholderDestinationNote:
      "Checkup Request Destination Placeholder: Configure NEXT_PUBLIC_CHECKUP_URL (or CHECKUP_URL in src/config/site.ts) to connect your live intake or scheduling link.",
    faqs: [
      {
        id: "checkup-what-is",
        question: "What is the Free Website & Online Marketing Checkup?",
        answer:
          "It is a complimentary review of your business website and online marketing presence designed to point out practical usability, visibility, and conversion improvements.",
      },
      {
        id: "checkup-areas",
        question: "What areas can the checkup review?",
        answer:
          "It reviews website presentation, mobile experience, basic online visibility, local marketing presence, conversion opportunities, and common digital marketing friction points.",
      },
      {
        id: "checkup-access",
        question: "How do I submit a checkup request?",
        answer:
          "This page uses a configurable destination slot (CHECKUP_URL) in src/config/site.ts. Once the live intake link is connected, the request button routes directly to that destination.",
      },
    ],
    featured: false,
  },
];

export const UPCOMING_PILLAR_PREVIEWS: UpcomingPillarPreview[] = [
  {
    id: "upcoming-saas-modules",
    title: "Focused Business SaaS Utilities",
    pillar: "software-saas",
    pillarLabel: "Software & SaaS",
    status: "Coming Soon",
    description:
      "Browser-based workflow and operational software modules scheduled for future catalog expansion across multiple niches.",
    plannedScope: [
      "Lightweight intake and scheduling tools",
      "Workflow and campaign organization utilities",
      `Clean browser-first interfaces sharing the ${brandConfig.name} system`,
    ],
  },
  {
    id: "upcoming-digital-services",
    title: "Workflow Setup & Implementation Services",
    pillar: "digital-services",
    pillarLabel: "Digital Services",
    status: "Coming Soon",
    description:
      "Hands-on digital configuration and onboarding services aligned with the platform's workflow architecture.",
    plannedScope: [
      "Digital product and template customization",
      "Workflow configuration and documentation setup",
      "Structured implementation support for service teams",
    ],
  },
];

export function getCategoryBySlug(slug: string): CatalogCategory | undefined {
  return CATALOG_CATEGORIES.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: CategorySlug): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter(
    (product) => product.categorySlug === categorySlug
  );
}

export function getProductsByPillar(pillar: PlatformPillarId): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter((product) => product.pillar === pillar);
}

export function getRelatedProducts(
  currentProductId: string,
  categorySlug: CategorySlug
): CatalogProduct[] {
  return CATALOG_PRODUCTS.filter(
    (product) =>
      product.id !== currentProductId && product.categorySlug === categorySlug
  );
}

export function getCategoryServiceOffering(
  categorySlug: string,
  itemSlug: string
): { category: CatalogCategory; service: CategoryServiceOffering } | undefined {
  const category = getCategoryBySlug(categorySlug);
  if (!category?.services) {
    return undefined;
  }
  const service = category.services.find((item) => item.slug === itemSlug);
  if (!service) {
    return undefined;
  }
  return { category, service };
}
