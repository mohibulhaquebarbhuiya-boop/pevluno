"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Global site header.
 * Reusable across all future pages without per-page layout overrides.
 */
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isNavItemActive = (href: string): boolean => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href.startsWith("/#")) {
      return false;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[#0B1220] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            aria-label={brandConfig.homeAriaLabel}
          >
            <BrandMark tone="light" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-4 lg:flex lg:gap-6"
          >
            {siteConfig.navItems.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap text-sm transition-colors duration-200",
                    active
                      ? "font-semibold text-[#2563EB]"
                      : "font-medium text-[#475569] hover:text-[#0F172A]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href={siteConfig.primaryCta.href} variant="primary" size="sm">
              {siteConfig.primaryCta.label}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] transition-colors duration-200 hover:bg-[#F8FAFC] lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile navigation panel */}
      <div
        id="mobile-navigation"
        className={cn(
          "overflow-hidden border-t border-[#E2E8F0] bg-[#FFFFFF] transition-all duration-200 ease-out lg:hidden",
          mobileOpen ? "max-h-[440px] opacity-100" : "pointer-events-none max-h-0 border-t-0 opacity-0"
        )}
      >
        <Container className="py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => {
              const active = isNavItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-[var(--radius-md)] px-3 py-2.5 text-[0.9375rem] transition-colors duration-150",
                    active
                      ? "bg-[#F8FAFC] font-semibold text-[#2563EB]"
                      : "font-medium text-[#0F172A] hover:bg-[#F8FAFC] hover:text-[#2563EB]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-[#E2E8F0] pt-4">
            <Button
              href={siteConfig.primaryCta.href}
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setMobileOpen(false)}
            >
              {siteConfig.primaryCta.label}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
