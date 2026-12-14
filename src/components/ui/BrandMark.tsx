import Image from "next/image";
import { brandConfig } from "@/config/brand";
import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Global circular brand mark and wordmark.
 */
export function BrandMark({ tone = "light", className }: BrandMarkProps) {
  const isDark = tone === "dark";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/assets/images/pevluno-logo.png"
        alt=""
        width={32}
        height={32}
        preload
        unoptimized
        aria-hidden="true"
        className="h-8 w-8 shrink-0 rounded-full object-contain"
      />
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
