"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SystemeInlineForm } from "@/components/catalog/SystemeInlineForm";

export interface FreeWorkflowsActionBlockProps {
  ctaLabel: string;
  priceLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
}

/**
 * Preserves the Free HVAC Workflows CTA card and reveals the Systeme.io inline
 * form on click without linking to any external form service.
 */
export function FreeWorkflowsActionBlock({
  ctaLabel,
  priceLabel,
  secondaryHref,
  secondaryLabel,
}: FreeWorkflowsActionBlockProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[var(--shadow-sm)] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
          <div>
            <Badge variant="accent">Free Resource</Badge>
            <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
              Access &amp; Delivery Destination
            </h3>
          </div>
          <span className="text-2xl font-extrabold tracking-[-0.02em] text-[#0F172A]">
            {priceLabel}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="primary"
            size="lg"
            aria-expanded={showForm}
            onClick={() => setShowForm(true)}
          >
            {ctaLabel}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>

          <Button href={secondaryHref} variant="outline" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </div>

      {showForm ? <SystemeInlineForm /> : null}
    </div>
  );
}
