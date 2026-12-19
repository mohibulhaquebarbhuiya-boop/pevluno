import Link from "next/link";
import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "@/components/ui/BrandMark";

export interface FooterProps {
  copyrightText?: string;
  excludeLegalHrefs?: readonly string[];
}

/**
 * Global site footer.
 * Deep navy surface with consistent multi-column structure for Phase 1 and future phases.
 */
export function Footer({
  copyrightText,
  excludeLegalHrefs,
}: FooterProps = {}) {
  const visibleLegalLinks = excludeLegalHrefs?.length
    ? siteConfig.legalLinks.filter(
        (link) => !excludeLegalHrefs.includes(link.href)
      )
    : siteConfig.legalLinks;
  return (
    <footer className="border-t border-[#0B1220] bg-[#0B1220] text-[#FFFFFF]">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-[var(--radius-sm)] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              aria-label={brandConfig.homeAriaLabel}
            >
              <BrandMark tone="dark" />
            </Link>
            <p className="mt-4 max-w-[380px] text-[0.9375rem] leading-[1.65] text-[#FFFFFF]/75">
              {brandConfig.description}
            </p>
            {!copyrightText ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 px-3 py-1.5 text-xs font-medium text-[#FFFFFF]/80">
                <span className="h-2 w-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                {brandConfig.architectureBadge}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {siteConfig.footerColumns.map((column) => (
              <div key={column.heading}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]/60">
                  {column.heading}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[#FFFFFF]/80 transition-colors duration-200 hover:text-[#FFFFFF]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#FFFFFF]/12 pt-8 text-xs text-[#FFFFFF]/60">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>{brandConfig.name} — {brandConfig.tagline}</p>
            <p>
              {copyrightText ??
                `${brandConfig.footerSystemLabel} \u2022 ${brandConfig.footerArchitectureLabel}`}
            </p>
          </div>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {visibleLegalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-[#FFFFFF]/70 transition-colors duration-200 hover:text-[#FFFFFF]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
