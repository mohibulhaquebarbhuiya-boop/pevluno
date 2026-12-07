import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Global geometric brand mark and wordmark.
 */
export function BrandMark({ tone = "light", className }: BrandMarkProps) {
  const isDark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isDark ? "#2563EB" : "#0B1220"}
        />
        <rect x="8" y="8" width="7" height="7" rx="1.5" fill="#FFFFFF" />
        <rect x="17" y="8" width="7" height="7" rx="1.5" fill="#14B8A6" />
        <rect x="8" y="17" width="16" height="7" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
      </svg>
      <span
        className={cn(
          "text-lg font-bold tracking-[-0.02em]",
          isDark ? "text-[#FFFFFF]" : "text-[#0F172A]"
        )}
      >
        {brandConfig.name}
      </span>
    </span>
  );
}
