import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardTone = "white" | "soft" | "navy";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: CardTone;
  interactive?: boolean;
  padding?: "default" | "compact" | "none";
}

const toneClasses: Record<CardTone, string> = {
  white: "bg-[#FFFFFF] border-[#E2E8F0] text-[#0F172A]",
  soft: "bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]",
  navy: "bg-[#0B1220] border-[#FFFFFF]/15 text-[#FFFFFF]",
};

const paddingClasses = {
  default: "p-6 sm:p-7",
  compact: "p-5",
  none: "p-0",
};

/**
 * Unified card surface used across products, software, services, and categories.
 */
export function Card({
  children,
  tone = "white",
  interactive = false,
  padding = "default",
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-lg)] border shadow-[var(--shadow-xs)] transition-all duration-200 ease-out",
        toneClasses[tone],
        paddingClasses[padding],
        interactive &&
          tone !== "navy" &&
          "hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[var(--shadow-md)]",
        interactive &&
          tone === "navy" &&
          "hover:-translate-y-0.5 hover:border-[#FFFFFF]/25 hover:shadow-[var(--shadow-md)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("flex flex-col gap-2", className)}>{children}</div>;
}

export function CardTitle({
  children,
  className,
  as: Component = "h3",
}: {
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3" | "h4";
}) {
  return (
    <Component
      className={cn(
        "text-lg font-semibold leading-[1.35] tracking-[-0.015em] sm:text-[1.1875rem]",
        className
      )}
    >
      {children}
    </Component>
  );
}

export function CardDescription({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[0.9375rem] leading-[1.6]",
        tone === "dark" ? "text-[#FFFFFF]/75" : "text-[#475569]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function CardFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mt-6 pt-4 border-t border-[#E2E8F0]", className)}>
      {children}
    </div>
  );
}
