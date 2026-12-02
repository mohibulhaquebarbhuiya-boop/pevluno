import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: "default" | "narrow";
}

/**
 * Global responsive layout container.
 * Enforces consistent max width and horizontal padding across all breakpoints.
 */
export function Container({
  children,
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        size === "narrow" ? "max-w-[960px]" : "max-w-[1200px]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
