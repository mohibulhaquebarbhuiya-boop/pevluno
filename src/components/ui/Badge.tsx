import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "primary" | "accent" | "neutral" | "navy";

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: "bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20",
  accent: "bg-[#14B8A6]/12 text-[#0F172A] border-[#14B8A6]/30",
  neutral: "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]",
  navy: "bg-[#0B1220] text-[#FFFFFF] border-[#0B1220]",
};

/**
 * Consistent status and classification label.
 */
export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 text-xs font-semibold leading-none tracking-[0.01em]",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
