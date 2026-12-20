import Link from "next/link";
import {
  FileText,
  Globe,
  Megaphone,
  Workflow,
  Check,
} from "lucide-react";

const activeOffers = [
  {
    title: "Free Website & Online Marketing Checkup",
    subtitle: "Website, mobile & visibility review",
    badge: "Free Service",
    href: "/products/free-website-and-online-marketing-checkup",
    icon: Megaphone,
    iconBg: "bg-[#14B8A6]/12 text-[#14B8A6]",
    badgeStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "Web Design Services",
    subtitle: "Business sites, redesigns & landing pages",
    badge: "Active",
    href: "/categories/website-web-design",
    icon: Globe,
    iconBg: "bg-[#2563EB]/10 text-[#2563EB]",
    badgeStyle: "bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20",
  },
  {
    title: "Free HVAC AI Marketing Workflows",
    subtitle: "GBP content & new lead follow-up",
    badge: "Free",
    href: "/products/2-free-ai-marketing-workflows-for-hvac-companies",
    icon: Workflow,
    iconBg: "bg-[#2563EB]/10 text-[#2563EB]",
    badgeStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "15 HVAC AI Marketing Workflows",
    subtitle: "Complete one-time digital workflow pack",
    badge: "$9",
    href: "/products/15-ai-marketing-workflows-for-hvac-companies",
    icon: FileText,
    iconBg: "bg-[#0B1220] text-[#FFFFFF]",
    badgeStyle: "bg-[#0B1220] text-[#FFFFFF] border-[#0B1220]",
  },
];

/**
 * Architectural preview highlighting PEVLUNO's currently active offers above the fold
 * so first-time visitors immediately understand what is available today.
 */
export function HeroWorkspacePreview() {
  return (
    <div
      className="relative rounded-[var(--radius-xl)] border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-[var(--shadow-lg)] sm:p-6"
      aria-label="Active PEVLUNO offers overview"
    >
      <div className="mb-4 flex items-center justify-between rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 shadow-[var(--shadow-xs)]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="ml-2 text-xs font-semibold text-[#0F172A]">
            Active Services &amp; Products
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#14B8A6]/12 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
          Available Today
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {activeOffers.map((offer) => {
          const Icon = offer.icon;
          return (
            <Link
              key={offer.title}
              href={offer.href}
              className="group rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-[var(--shadow-sm)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] ${offer.iconBg}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span
                  className={`rounded-[var(--radius-sm)] border px-2 py-0.5 text-[10px] font-semibold leading-none ${offer.badgeStyle}`}
                >
                  {offer.badge}
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                {offer.title}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                {offer.subtitle}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="mt-3 rounded-[var(--radius-lg)] border border-[#0B1220] bg-[#0B1220] p-4 text-[#FFFFFF] shadow-[var(--shadow-sm)]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#FFFFFF]">
            Clear Next Step for Small Businesses
          </p>
          <span className="rounded-[var(--radius-sm)] bg-[#FFFFFF]/10 px-2 py-0.5 text-[10px] font-medium text-[#FFFFFF]">
            No Obligation
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-1.5 border-t border-[#FFFFFF]/12 pt-2.5 text-xs text-[#FFFFFF]/80 sm:grid-cols-2">
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
            Free Website Checkup
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
            Mobile-Friendly Web Design
          </span>
        </div>
      </div>
    </div>
  );
}
