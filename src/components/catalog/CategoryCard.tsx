import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogCategory } from "@/data/catalog";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";

export interface CategoryCardProps {
  category: CatalogCategory;
  productCount?: number;
}

/**
 * Unified category card linking to /categories/[slug] so every category card has a clear destination.
 */
export function CategoryCard({ category, productCount = 0 }: CategoryCardProps) {
  const isActive = category.status === "Active";
  const href = category.ctaHref ?? `/categories/${category.slug}`;
  const serviceCount = category.services?.length ?? 0;
  const productGroupCount = category.productGroups?.length ?? 0;
  const activeCount =
    serviceCount > 0
      ? serviceCount
      : productGroupCount > 0
        ? productGroupCount
        : productCount;
  const badgeLabel =
    category.badgeLabel ??
    (!isActive
      ? category.status
      : serviceCount > 0
        ? `${activeCount} ${activeCount === 1 ? "Service" : "Services"} Active`
        : productGroupCount > 0
          ? `${activeCount} ${activeCount === 1 ? "Product Group" : "Product Groups"}`
          : `${activeCount} ${activeCount === 1 ? "Product" : "Products"} Active`);
  const footerCtaLabel =
    category.ctaLabel ??
    (isActive ? `Explore ${category.name}` : "View planned scope");

  return (
    <Link href={href} className="group block h-full rounded-[var(--radius-lg)]">
      <Card
        tone="white"
        interactive
        padding="compact"
        className="flex h-full flex-col justify-between"
      >
        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <IconBox
              icon={category.icon}
              variant={isActive ? "primary" : "neutral"}
              size="md"
            />
            <Badge variant={isActive ? "accent" : "neutral"}>
              {badgeLabel}
            </Badge>
          </div>
          <CardTitle className="mt-2 text-[#0F172A] transition-colors duration-150 group-hover:text-[#2563EB]">
            {category.name}
          </CardTitle>
          <CardDescription>{category.summary}</CardDescription>
        </CardHeader>

        <CardFooter className="mt-5 flex items-center justify-between pt-3">
          <span className="text-xs font-semibold text-[#2563EB]">
            {footerCtaLabel}
          </span>
          <ArrowRight
            className="h-4 w-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </CardFooter>
      </Card>
    </Link>
  );
}
