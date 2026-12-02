import { FileText, Layers, Wrench, Check } from "lucide-react";

/**
 * Clean architectural UI composition representing the unified platform
 * without relying on generic stock imagery or invented metrics.
 */
export function HeroWorkspacePreview() {
  return (
    <div
      className="relative rounded-[var(--radius-xl)] border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-[var(--shadow-lg)] sm:p-6"
      aria-label="Platform workspace structure preview"
    >
      {/* Window chrome */}
      <div className="mb-4 flex items-center justify-between rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 shadow-[var(--shadow-xs)]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" aria-hidden="true" />
          <span className="ml-2 text-xs font-semibold text-[#0F172A]">
            Platform Workspace
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#14B8A6]/12 px-2.5 py-1 text-[11px] font-semibold text-[#0F172A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
          Unified System
        </span>
      </div>

      {/* Three core tracks inside the workspace */}
      <div className="grid gap-3">
        <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[var(--shadow-xs)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#2563EB]/10 text-[#2563EB]">
                <FileText className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Digital Products
                </p>
                <p className="text-xs text-[#475569]">
                  SOP kits, templates &amp; workflow packs
                </p>
              </div>
            </div>
            <span className="rounded-[var(--radius-sm)] border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
              Modular
            </span>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-[var(--shadow-xs)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#14B8A6]/12 text-[#14B8A6]">
                <Layers className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Software &amp; SaaS
                </p>
                <p className="text-xs text-[#475569]">
                  Purpose-built web apps &amp; utilities
                </p>
              </div>
            </div>
            <span className="rounded-[var(--radius-sm)] border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]">
              Cloud Ready
            </span>
          </div>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-[#0B1220] bg-[#0B1220] p-4 text-[#FFFFFF] shadow-[var(--shadow-sm)]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[#2563EB] text-[#FFFFFF]">
                <Wrench className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#FFFFFF]">
                  Digital Services
                </p>
                <p className="text-xs text-[#FFFFFF]/70">
                  Workflow setup &amp; technical implementation
                </p>
              </div>
            </div>
            <span className="rounded-[var(--radius-sm)] bg-[#FFFFFF]/10 px-2 py-0.5 text-[11px] font-medium text-[#FFFFFF]">
              Guided
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2 border-t border-[#FFFFFF]/12 pt-3 text-xs text-[#FFFFFF]/80">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
              Multi-Niche Structure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#14B8A6]" strokeWidth={2} aria-hidden="true" />
              Standardized Docs
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
