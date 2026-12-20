import { brandConfig } from "@/config/brand";

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export type ActionDestinationKey =
  | "PAID_HVAC_WORKFLOWS_URL"
  | "CHECKUP_URL";

/**
 * Global site configuration and configurable external access/purchase URLs.
 * Brand identity fields are sourced from @/config/brand.
 * Empty URL values intentionally trigger the Phase 2 access/purchase placeholder
 * state so no fake checkout or assumed domain is rendered.
 */
export const siteConfig = {
  name: brandConfig.name,
  tagline: brandConfig.tagline,
  description: brandConfig.description,
  siteUrl: brandConfig.siteUrl,
  contact: {
    email: "hello@pevluno.com",
  },
  actionDestinations: {
    PAID_HVAC_WORKFLOWS_URL:
      process.env.NEXT_PUBLIC_PAID_HVAC_WORKFLOWS_URL?.trim() ||
      "https://www.paypal.com/ncp/payment/X4Y8KN8JQTTVC",
    CHECKUP_URL:
      process.env.NEXT_PUBLIC_CHECKUP_URL?.trim() ||
      "https://docs.google.com/forms/d/e/1FAIpQLSeKIKjgN5kUk1LPMueJkUPsUzkv9BcYf7oNnjWdCj5iuyyl-w/viewform?usp=header",
  } satisfies Record<ActionDestinationKey, string>,
  navItems: [
    { label: "Home", href: "/" },
    { label: "Web Design", href: "/categories/website-web-design" },
    { label: "Free Checkup", href: "/products/free-website-and-online-marketing-checkup" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  primaryCta: {
    label: "Get Free Checkup",
    href: "/products/free-website-and-online-marketing-checkup",
  },
  footerColumns: [
    {
      heading: "Platform",
      links: [
        { label: "Core Offerings", href: "/offerings" },
        { label: "Product Catalog", href: "/products" },
        { label: "Digital Products", href: "/offerings#digital-products" },
        { label: "Software & SaaS", href: "/offerings#software-saas" },
        { label: "Digital Services", href: "/offerings#digital-services" },
      ],
    },
    {
      heading: "Categories & Featured",
      links: [
        { label: "All Categories", href: "/categories" },
        { label: "HVAC Category", href: "/categories/hvac" },
        { label: "Website & Web Design", href: "/categories/website-web-design" },
        {
          label: "2 Free AI Marketing Workflows",
          href: "/products/2-free-ai-marketing-workflows-for-hvac-companies",
        },
        {
          label: "15 AI Marketing Workflows ($9)",
          href: "/products/15-ai-marketing-workflows-for-hvac-companies",
        },
        {
          label: "Free Website & Marketing Checkup",
          href: "/products/free-website-and-online-marketing-checkup",
        },
      ],
    },
    {
      heading: "Company & Overview",
      links: [
        { label: "About PEVLUNO", href: "/about" },
        { label: "Contact Us", href: "/contact" },
        { label: "Why PEVLUNO", href: "/#why-us" },
        { label: "How It Works", href: "/#how-it-works" },
        { label: "Get Started", href: "/#get-started" },
      ],
    },
  ] satisfies FooterColumn[],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Earnings Disclaimer", href: "/earnings-disclaimer" },
    { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  ] satisfies NavItem[],
};

export function getActionDestinationUrl(key: ActionDestinationKey): string {
  return siteConfig.actionDestinations[key];
}
