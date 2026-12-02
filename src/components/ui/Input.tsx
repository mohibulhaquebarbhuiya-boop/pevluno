import type { InputHTMLAttributes, LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * Form field primitives defined in Phase 1 so future pages reuse the exact
 * border, radius, typography, and focus tokens.
 */
export function FormLabel({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("block text-sm font-medium text-[#0F172A] mb-1.5", className)}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 text-[0.9375rem] text-[#0F172A] placeholder:text-[#475569]/70 shadow-[var(--shadow-xs)] transition-colors duration-200 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:opacity-60",
        className
      )}
      {...props}
    />
  );
}
