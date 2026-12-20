import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Layers,
  Wrench,
  CheckCircle2,
  Compass,
  Globe,
  Megaphone,
  Building2,
} from "lucide-react";

export interface PillarItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  accentTone: "primary" | "accent" | "navy";
}

export interface HomepagePillarItem {
  id: string;
  title: string;
  tag: string;
  status: "Available Now" | "Coming Soon";
  description: string;
  highlights: string[];
  icon: LucideIcon;
  accentTone: "primary" | "accent" | "navy";
  href: string;
  ctaLabel: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const offeringPillars: PillarItem[] = [
  {
    id: "digital-products",
    title: "Digital Products",
    tag: "Templates & Toolkits",
    description:
      "Structured templates, operational playbooks, SOP kits, and workflow packs built for practical day-to-day business execution.",
    highlights: [
      "Ready-to-customize operational templates",
      "Repeatable checklists and SOP frameworks",
      "Structured prompt and workflow packs",
    ],
    icon: FileText,
    accentTone: "primary",
  },
  {
    id: "software-saas",
    title: "Software & SaaS",
    tag: "Cloud Applications",
    description:
      "Focused web software and lightweight SaaS tools designed to simplify scheduling, intake, tracking, and routine team workflows.",
    highlights: [
      "Clean browser-based interfaces",
      "Purpose-built operational utilities",
      "Modular tools that fit existing stacks",
    ],
    icon: Layers,
    accentTone: "accent",
  },
  {
    id: "digital-services",
    title: "Digital Services",
    tag: "Implementation & Setup",
    description:
      "Hands-on digital implementation, workflow configuration, automation setup, and tailored system support for growing teams.",
    highlights: [
      "Workflow and system configuration",
      "Custom automation and integration setup",
      "Practical onboarding documentation",
    ],
    icon: Wrench,
    accentTone: "navy",
  },
];

export const homepagePillars: HomepagePillarItem[] = [
  {
    id: "digital-products",
    title: "Digital Products",
    tag: "Templates & Workflows",
    status: "Available Now",
    description:
      "Ready-to-use HVAC AI marketing workflows available today, with additional business templates and playbooks in development.",
    highlights: [
      "2 Free & 15 Paid ($9) HVAC AI Marketing Workflows (Available Now)",
      "Cross-industry AI workflow packs (Coming Soon)",
      "Business & marketing templates (Coming Soon)",
    ],
    icon: FileText,
    accentTone: "primary",
    href: "/products",
    ctaLabel: "Explore Digital Products",
  },
  {
    id: "software-saas",
    title: "Software & SaaS",
    tag: "Cloud Applications",
    status: "Coming Soon",
    description:
      "Focused browser-based software utilities and lightweight SaaS tools planned across upcoming platform phases.",
    highlights: [
      "Lightweight intake and scheduling utilities (Coming Soon)",
      "Workflow and campaign organization tools (Coming Soon)",
      "Modular browser-first tools (Coming Soon)",
    ],
    icon: Layers,
    accentTone: "accent",
    href: "/offerings#software-saas",
    ctaLabel: "View Software Roadmap",
  },
  {
    id: "website-web-design",
    title: "Website & Web Design",
    tag: "Service Category",
    status: "Available Now",
    description:
      "Mobile-friendly business websites, redesigns, landing pages, and ongoing website maintenance built for clarity and usability.",
    highlights: [
      "Website Creation & Website Redesign (Available Now)",
      "Landing Page Creation & Maintenance (Available Now)",
      "Website Conversion Optimization (Available Now)",
    ],
    icon: Globe,
    accentTone: "primary",
    href: "/categories/website-web-design",
    ctaLabel: "Explore Web Design",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tag: "Marketing & Review",
    status: "Available Now",
    description:
      "Complimentary website and online marketing reviews for small businesses, paired with structured local marketing workflows.",
    highlights: [
      "Free Website & Online Marketing Checkup (Available Now)",
      "HVAC AI Marketing Workflow Packs (Available Now)",
      "Additional campaign playbooks (Coming Soon)",
    ],
    icon: Megaphone,
    accentTone: "accent",
    href: "/products/free-website-and-online-marketing-checkup",
    ctaLabel: "Get Your Free Checkup",
  },
  {
    id: "implementation-setup",
    title: "Implementation & Setup",
    tag: "Digital Services",
    status: "Coming Soon",
    description:
      "Website setup is available through our Web Design services today, while standalone workflow configuration and automation setup expand next.",
    highlights: [
      "Website setup & launch support (Available with Web Design)",
      "Custom workflow configuration (Coming Soon)",
      "Ongoing onboarding packages (Coming Soon)",
    ],
    icon: Wrench,
    accentTone: "navy",
    href: "/contact",
    ctaLabel: "Contact PEVLUNO",
  },
  {
    id: "industry-niches",
    title: "Industry Niches",
    tag: "Multi-Niche Rollout",
    status: "Coming Soon",
    description:
      "HVAC AI workflow packs are available today; dedicated niche workflow collections for additional local industries are coming soon.",
    highlights: [
      "HVAC AI Marketing Workflows (Available Now)",
      "Dental, Plumbing & Roofing packs (Coming Soon)",
      "Cleaning, Real Estate & local trades (Coming Soon)",
    ],
    icon: Building2,
    accentTone: "navy",
    href: "/categories",
    ctaLabel: "Browse Categories",
  },
];

export const benefitItems: BenefitItem[] = [
  {
    id: "practical-solutions",
    title: "Practical Digital Solutions",
    description:
      "Tools, websites, and reviews built around day-to-day small-business priorities—visibility, mobile usability, and clear customer inquiries.",
    icon: CheckCircle2,
  },
  {
    id: "clear-communication",
    title: "Clear, Straightforward Communication",
    description:
      "Plain-English recommendations and transparent scope without confusing jargon, inflated promises, or hidden steps.",
    icon: Compass,
  },
  {
    id: "mobile-friendly-websites",
    title: "Mobile-Friendly Website Solutions",
    description:
      "Clean, responsive website structures designed so visitors on phones and desktops can find services and contact you effortlessly.",
    icon: Globe,
  },
  {
    id: "useful-implementation",
    title: "Focused on Real Implementation",
    description:
      "Workflows, templates, and implementation support designed for real business needs—prioritizing useful execution over unnecessary complexity.",
    icon: Wrench,
  },
];

export const processSteps: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Start With a Checkup or Service",
    description:
      "Request a complimentary Website & Online Marketing Checkup, explore Website & Web Design services, or start with our active AI marketing workflows.",
  },
  {
    stepNumber: "02",
    title: "Get Clear Recommendations",
    description:
      "Receive practical, plain-English feedback on your website and online visibility—or review tailored project scope for a new or redesigned site.",
  },
  {
    stepNumber: "03",
    title: "Implement & Grow Steadily",
    description:
      "Apply actionable improvements, launch a clean mobile-friendly website, and add digital workflow tools as your business grows.",
  },
];
