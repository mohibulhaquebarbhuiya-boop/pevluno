import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface = "white" | "soft" | "navy";
export type SectionSpacing = "default" | "compact" | "hero";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  bordered?: boolean;
}

const surfaceClasses: Record<SectionSurface, string> = {
  white: "bg-[#FFFFFF] text-[#0F172A]",
  soft: "bg-[#F8FAFC] text-[#0F172A]",
  navy: "bg-[#0B1220] text-[#FFFFFF]",
};

const spacingClasses: Record<SectionSpacing, string> = {
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-20 lg:py-24",
  hero: "pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28",
};

/**
 * Global section wrapper enforcing consistent vertical rhythm and surface hierarchy.
 */
export function Section({
  children,
  surface = "white",
  spacing = "default",
  bordered = false,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        surfaceClasses[surface],
        spacingClasses[spacing],
        bordered && surface !== "navy" && "border-y border-[#E2E8F0]",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}

export interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Standardized section heading block with controlled line length and typography scale.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-[680px]",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.12em]",
            isDark ? "text-[#14B8A6]" : "text-[#2563EB]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[2.125rem] lg:text-[2.25rem]",
          isDark ? "text-[#FFFFFF]" : "text-[#0F172A]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-[1.65] sm:text-[1.0625rem]",
            isDark ? "text-[#FFFFFF]/80" : "text-[#475569]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
