import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Layers,
  Wrench,
  CheckCircle2,
  Blocks,
  Compass,
  BookOpen,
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
  status: "Active" | "Coming Soon";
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
    status: "Active",
    description:
      "Practical, ready-to-use AI workflows, marketing templates, business documents, prompt packs, and playbooks for businesses and marketers.",
    highlights: [
      "AI Marketing Workflows & Prompt Packs",
      "Marketing & Business Templates & Playbooks",
      "Includes active HVAC workflows (Free & $9)",
    ],
    icon: FileText,
    accentTone: "primary",
    href: "/categories/digital-products",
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
      "Lightweight intake and scheduling utilities (Planned)",
      "Workflow and campaign organization tools (Planned)",
      "Modular browser-first architecture (Coming Soon)",
    ],
    icon: Layers,
    accentTone: "accent",
    href: "/offerings#software-saas",
    ctaLabel: "Explore software roadmap",
  },
  {
    id: "website-web-design",
    title: "Website & Web Design",
    tag: "Service Category",
    status: "Active",
    description:
      "Dedicated top-level website and web design services—completely separate from digital marketing and industry niches—built for clarity and usability.",
    highlights: [
      "Website Creation & Website Redesign",
      "Landing Page Creation & Website Maintenance",
      "Website Conversion Optimization",
    ],
    icon: Globe,
    accentTone: "primary",
    href: "/categories/website-web-design",
    ctaLabel: "Explore Website & Web Design",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tag: "Marketing Pillar",
    status: "Active",
    description:
      "Dedicated digital marketing evaluations and structured campaign workflows to strengthen local visibility, messaging, and lead follow-up.",
    highlights: [
      "Free Website & Online Marketing Checkup",
      "Active HVAC AI marketing workflow packs",
      "Cross-industry AI Marketing & Workflows (Coming Soon)",
    ],
    icon: Megaphone,
    accentTone: "accent",
    href: "/products/free-website-and-online-marketing-checkup",
    ctaLabel: "Explore Digital Marketing",
  },
  {
    id: "implementation-setup",
    title: "Implementation & Setup",
    tag: "Digital Services",
    status: "Active",
    description:
      "Structured configuration, setup support, and practical onboarding to help businesses put digital tools and workflows into operation.",
    highlights: [
      "Complimentary review & setup intake (Active)",
      "Workflow configuration & documentation setup (Coming Soon)",
      "Tailored implementation support (Coming Soon)",
    ],
    icon: Wrench,
    accentTone: "navy",
    href: "/offerings#digital-services",
    ctaLabel: "View Implementation & Setup",
  },
  {
    id: "industry-niches",
    title: "Industry Niches",
    tag: "Multi-Niche Rollout",
    status: "Active",
    description:
      "Dedicated industry tracks starting with active HVAC resources and expanding across additional local service verticals.",
    highlights: [
      "HVAC category active (3 offerings available)",
      "Dental, Plumbing, Roofing & Cleaning (Coming Soon)",
      "Real Estate & Other Local Services (Coming Soon)",
    ],
    icon: Building2,
    accentTone: "navy",
    href: "/categories",
    ctaLabel: "Browse industry niches",
  },
];

export const benefitItems: BenefitItem[] = [
  {
    id: "practical-execution",
    title: "Built for Practical Execution",
    description:
      "Every product, tool, and service focuses on real operational bottlenecks—intake, documentation, follow-up, and delivery—without unnecessary complexity.",
    icon: CheckCircle2,
  },
  {
    id: "modular-architecture",
    title: "Modular Across Niches",
    description:
      "Start with a single digital template or software utility, then add adjacent workflows and implementation services only when your team needs them.",
    icon: Blocks,
  },
  {
    id: "consistent-structure",
    title: "Consistent System Structure",
    description:
      "Resources share a clean naming, documentation, and workflow format so teams do not have to relearn a different structure for every tool.",
    icon: Compass,
  },
  {
    id: "clear-documentation",
    title: "Clear Setup Documentation",
    description:
      "Each release is structured with step-by-step usage notes and plain-English checklists to keep onboarding straightforward.",
    icon: BookOpen,
  },
];

export const processSteps: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Choose Your Category & Format",
    description:
      "Select the industry niche or business function you are working on, then pick a digital product, SaaS tool, or digital service.",
  },
  {
    stepNumber: "02",
    title: "Configure for Your Workflow",
    description:
      "Adapt templates to your terminology, activate the software tools your team uses, or scope implementation support around your stack.",
  },
  {
    stepNumber: "03",
    title: "Expand as Operations Grow",
    description:
      "Add new playbooks, automations, and niche modules from the same unified platform as your business processes evolve.",
  },
];
