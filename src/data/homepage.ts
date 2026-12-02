import type { LucideIcon } from "lucide-react";
import {
  FileText,
  Layers,
  Wrench,
  CheckCircle2,
  Blocks,
  Compass,
  BookOpen,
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
