import Link from "next/link";
import { ArrowRight, Check, Wrench } from "lucide-react";
import type { CategoryServiceOffering } from "@/data/catalog";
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

export interface CategoryServiceCardProps {
  categorySlug: string;
  categoryName: string;
  service: CategoryServiceOffering;
}

/**
 * Unified service offering card shared across the Website & Web Design category page
 * and Catalog Explorer so every service card displays its title, description,
 * core scope points, and "View Service" CTA consistently.
 */
export function CategoryServiceCard({
  categorySlug,
  categoryName,
  service,
}: CategoryServiceCardProps) {
  const detailHref = `/categories/${categorySlug}/${service.slug}`;

  return (
    <Card tone="white" interactive className="flex flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{service.pillarLabel}</Badge>
          <Badge variant="accent">Service Offering</Badge>
        </div>

        <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-3">
            <IconBox icon={Wrench} variant="neutral" size="sm" />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                {categoryName}
              </p>
              <p className="text-sm font-semibold text-[#0F172A]">
                Active Service Category
              </p>
            </div>
          </div>
        </div>

        <CardTitle className="mt-3 text-[#0F172A]">
          <Link
            href={detailHref}
            className="transition-colors duration-150 hover:text-[#2563EB]"
          >
            {service.name}
          </Link>
        </CardTitle>
        <CardDescription>{service.summary}</CardDescription>
      </CardHeader>

      <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-[#475569]">
        {service.scopePoints.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/categories/${categorySlug}`}
          className="text-xs font-medium text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
        >
          {categoryName}
        </Link>
        <Button href={detailHref} variant="primary" size="sm">
          View Service
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
}
