import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type IconBoxVariant = "primary" | "accent" | "neutral" | "navy";

export interface IconBoxProps {
  icon: LucideIcon;
  variant?: IconBoxVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantClasses: Record<IconBoxVariant, string> = {
  primary: "bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/15",
  accent: "bg-[#14B8A6]/12 text-[#14B8A6] border-[#14B8A6]/20",
  neutral: "bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]",
  navy: "bg-[#0B1220] text-[#FFFFFF] border-[#0B1220]",
};

const sizeClasses = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-12 w-12",
};

const iconSizeClasses = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

/**
 * Unified stroked icon container enforcing one consistent icon weight and geometry.
 */
export function IconBox({
  icon: Icon,
  variant = "primary",
  size = "md",
  className,
}: IconBoxProps) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[var(--radius-md)] border",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      aria-hidden="true"
    >
      <Icon className={iconSizeClasses[size]} strokeWidth={1.75} />
    </div>
  );
}
