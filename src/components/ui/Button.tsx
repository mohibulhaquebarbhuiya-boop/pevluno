import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "outline-dark" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#2563EB] text-[#FFFFFF] border border-[#2563EB] shadow-[var(--shadow-xs)] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] active:translate-y-px",
  secondary:
    "bg-[#0B1220] text-[#FFFFFF] border border-[#0B1220] shadow-[var(--shadow-xs)] hover:bg-[#0F172A] hover:border-[#0F172A] active:translate-y-px",
  outline:
    "bg-[#FFFFFF] text-[#0F172A] border border-[#E2E8F0] shadow-[var(--shadow-xs)] hover:bg-[#F8FAFC] hover:border-[#475569]/40",
  "outline-dark":
    "bg-transparent text-[#FFFFFF] border border-[#FFFFFF]/25 hover:bg-[#FFFFFF]/10 hover:border-[#FFFFFF]/50",
  ghost:
    "bg-transparent text-[#2563EB] border border-transparent hover:text-[#1D4ED8] hover:bg-[#F8FAFC] px-2",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-[0.9375rem] gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

const baseStyles =
  "inline-flex items-center justify-center rounded-[var(--radius-md)] font-semibold leading-none whitespace-nowrap select-none transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-50";

/**
 * Reusable button system shared across links and form actions.
 * Uses native anchor elements for same-page hash links and external URLs
 * so fragment scrolling never triggers Next.js client router errors.
 */
export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      href,
      variant = "primary",
      size = "md",
      className,
      children,
      ...linkProps
    } = props;

    const classes = cn(
      baseStyles,
      variantStyles[variant],
      variant === "ghost" && size === "md"
        ? "h-10 px-2.5 text-[0.9375rem] gap-1.5"
        : sizeStyles[size],
      className
    );

    const isNativeAnchor =
      href.startsWith("#") ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("/downloads/") ||
      href.toLowerCase().endsWith(".pdf") ||
      linkProps.target === "_blank";

    if (isNativeAnchor) {
      return (
        <a href={href} className={classes} {...linkProps}>
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant = "primary",
    size = "md",
    className,
    children,
    ...buttonProps
  } = props;

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    variant === "ghost" && size === "md"
      ? "h-10 px-2.5 text-[0.9375rem] gap-1.5"
      : sizeStyles[size],
    className
  );

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
