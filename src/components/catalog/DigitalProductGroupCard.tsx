import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DigitalProductGroup } from "@/data/catalog";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";

export interface DigitalProductGroupCardProps {
  group: DigitalProductGroup;
}

/**
 * Unified Digital Products group card used on /categories/digital-products
 * and in the Catalog Explorer when filtering by Digital Products.
 */
export function DigitalProductGroupCard({ group }: DigitalProductGroupCardProps) {
  const isActive = group.status === "Active";
  const Icon = group.icon;

  return (
    <Card tone="white" interactive className="flex flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">Digital Products</Badge>
          <Badge variant={isActive ? "accent" : "neutral"}>{group.status}</Badge>
        </div>

        <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-3">
            <IconBox
              icon={Icon}
              variant={isActive ? "primary" : "neutral"}
              size="sm"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                Product Group
              </p>
              <p className="text-sm font-semibold text-[#0F172A]">
                {isActive ? "Active Product Track" : "Planned Product Track"}
              </p>
            </div>
          </div>
        </div>

        <CardTitle className="mt-3 text-[#0F172A]">
          <Link
            href={group.ctaHref}
            className="transition-colors duration-150 hover:text-[#2563EB]"
          >
            {group.name}
          </Link>
        </CardTitle>
        <CardDescription>{group.summary}</CardDescription>
      </CardHeader>

      <CardFooter className="mt-auto flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#475569]">
          Digital Products
        </span>
        <Button href={group.ctaHref} variant="primary" size="sm">
          {group.ctaLabel}
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
}
