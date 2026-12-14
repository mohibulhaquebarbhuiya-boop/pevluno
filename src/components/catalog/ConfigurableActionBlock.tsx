"use client";

import { useState } from "react";
import { ExternalLink, Info } from "lucide-react";
import { getActionDestinationUrl, type ActionDestinationKey } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

export interface ConfigurableActionBlockProps {
  destinationKey: ActionDestinationKey;
  ctaLabel: string;
  priceLabel: string;
  placeholderNote: string;
  actionHeading?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

/**
 * Configurable product access/purchase block.
 * Connects to external checkout/delivery URLs via siteConfig when available,
 * or keeps the primary blue CTA visually active while surfacing an honest
 * destination placeholder notice (with zero fake checkout functionality).
 */
export function ConfigurableActionBlock({
  destinationKey,
  ctaLabel,
  priceLabel,
  placeholderNote,
  actionHeading,
  secondaryHref,
  secondaryLabel,
}: ConfigurableActionBlockProps) {
  const destinationUrl = getActionDestinationUrl(destinationKey);
  const [highlighted, setHighlighted] = useState(false);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[var(--shadow-sm)] sm:p-8">
      {actionHeading ? (
        <h3 className="text-lg font-bold text-[#0F172A] sm:text-xl">
          {actionHeading}
        </h3>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <Badge variant={destinationUrl ? "accent" : "neutral"}>
              {destinationUrl ? "External Access Ready" : "Destination Placeholder"}
            </Badge>
            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
              Access &amp; Delivery Destination
            </h3>
          </div>
          <span className="text-2xl font-extrabold tracking-[-0.02em] text-[#0F172A]">
            {priceLabel}
          </span>
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        {destinationUrl ? (
          <Button
            href={destinationUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
          >
            {ctaLabel}
            <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        ) : (
          <Button
            type="button"
            variant="primary"
            size="lg"
            aria-describedby="destination-placeholder-note"
            onClick={() => setHighlighted(true)}
          >
            {ctaLabel}
          </Button>
        )}

        {secondaryHref && secondaryLabel ? (
          <Button href={secondaryHref} variant="outline" size="lg">
            {secondaryLabel}
          </Button>
        ) : null}
      </div>

      {!destinationUrl ? (
        <div
          id="destination-placeholder-note"
          className={cn(
            "mt-5 flex items-start gap-3 rounded-[var(--radius-md)] border p-4 text-sm leading-relaxed transition-colors duration-200",
            highlighted
              ? "border-[#2563EB]/45 bg-[#2563EB]/5 text-[#0F172A]"
              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]"
          )}
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <p>{placeholderNote}</p>
            {highlighted ? (
              <p className="mt-1.5 text-xs font-semibold text-[#2563EB]">
                Destination pending: automated checkout is intentionally disabled
                until a live external URL is supplied.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
