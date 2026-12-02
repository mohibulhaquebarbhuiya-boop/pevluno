import {
  FileText,
  Layers,
  Globe,
  Megaphone,
  Wrench,
  Building2,
  Check,
} from "lucide-react";

const previewPillars = [
  {
    title: "Digital Products",
    subtitle: "Workflow packs & templates",
    status: "Active",
    icon: FileText,
    iconBg: "bg-[#2563EB]/10 text-[#2563EB]",
    statusStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "Software & SaaS",
    subtitle: "Browser-based cloud tools",
    status: "Coming Soon",
    icon: Layers,
    iconBg: "bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]",
    statusStyle: "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]",
  },
  {
    title: "Website & Web Design",
    subtitle: "Dedicated service category",
    status: "Active",
    icon: Globe,
    iconBg: "bg-[#2563EB]/10 text-[#2563EB]",
    statusStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "Digital Marketing",
    subtitle: "Checkups & AI workflows",
    status: "Active",
    icon: Megaphone,
    iconBg: "bg-[#14B8A6]/12 text-[#14B8A6]",
    statusStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "Implementation & Setup",
    subtitle: "Configuration & onboarding",
    status: "Active",
    icon: Wrench,
    iconBg: "bg-[#0B1220] text-[#FFFFFF]",
    statusStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
  {
    title: "Industry Niches",
    subtitle: "HVAC active • More coming",
    status: "Active",
    icon: Building2,
    iconBg: "bg-[#14B8A6]/12 text-[#14B8A6]",
    statusStyle: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  },
];

/**
 * Clean architectural UI composition representing the unified six-pillar platform
 * without relying on generic stock imagery or invented metrics.
 */
export function HeroWorkspacePreview() {
  return (
    <div
      className="relative rounded-[var(--radius-xl)] border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-[var(--shadow-lg)] sm:p-6"
      aria-label="Platform six-pillar structure preview"
    >
      {/* Window chrome */}
      <div className="mb-4 flex items-center justify-between rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 shadow-[var(--shadow-xs)]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="ml-2 text-xs font-semibold text-[#0F172A]">
            Platform Architecture
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#14B8A6]/12 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
          6 Core Pillars
        </span>
      </div>

      {/* Six core pillars inside the workspace */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {previewPillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 shadow-[var(--shadow-xs)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md)] ${pillar.iconBg}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <span
                  className={`rounded-[var(--radius-sm)] border px-2 py-0.5 text-[10px] font-semibold leading-none ${pillar.statusStyle}`}
                >
                  {pillar.status}
                </span>
              </div>
              <p className="mt-2.5 text-xs font-semibold text-[#0F172A]">
                {pillar.title}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#475569]">
                {pillar.subtitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Active catalog summary bar */}
      <div className="mt-3 rounded-[var(--radius-lg)] border border-[#0B1220] bg-[#0B1220] p-4 text-[#FFFFFF] shadow-[var(--shadow-sm)]">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#FFFFFF]">
            Available Across Active Tracks
          </p>
          <span className="rounded-[var(--radius-sm)] bg-[#FFFFFF]/10 px-2 py-0.5 text-[10px] font-medium text-[#FFFFFF]">
            Multi-Niche
          </span>
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-1.5 border-t border-[#FFFFFF]/12 pt-2.5 text-xs text-[#FFFFFF]/80 sm:grid-cols-2">
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
            5 Web Design Services
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
            HVAC Workflows &amp; Checkup
          </span>
        </div>
      </div>
    </div>
  );
}
