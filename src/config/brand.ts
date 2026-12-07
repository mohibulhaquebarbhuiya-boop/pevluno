/**
 * Centralized brand identity and metadata configuration.
 * Serves as the single source of truth for the platform's brand name,
 * tagline, description, site URL, and metadata defaults across all routes
 * and layout components.
 */
const brandName = process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "PEVLUNO";
const brandTagline = "Digital Products, Software & Services";
const brandDescription =
  "A multi-niche digital business platform offering practical digital products, SaaS software tools, operational workflows, and specialized digital services for modern businesses.";
const brandSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://pevluno.com";

export const brandConfig = {
  name: brandName,
  tagline: brandTagline,
  description: brandDescription,
  siteUrl: brandSiteUrl,
  locale: "en_US",
  defaultTitle: `${brandName} | ${brandTagline} for Modern Businesses`,
  titleTemplate: `%s | ${brandName}`,
  homeAriaLabel: `${brandName} home`,
  architectureBadge: "Multi-Niche Platform Architecture",
  footerSystemLabel: "Unified Design System",
  footerArchitectureLabel: "Multi-Niche Architecture",
} as const;

export type BrandConfig = typeof brandConfig;
