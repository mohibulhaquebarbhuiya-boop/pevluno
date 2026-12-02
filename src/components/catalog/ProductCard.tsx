import Link from "next/link";
import { ArrowRight, Check, FileText, Wrench } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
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

export interface ProductCardProps {
  product: CatalogProduct;
}

/**
 * Unified product card shared across the Homepage, Catalog, Category, and Related Product views.
 */
export function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.slug}`;
  const isFree = product.priceType === "Free";
  const isService = product.pillar === "digital-services";

  const sublabel = isService
    ? "Free Service Offer"
    : isFree
      ? "Free Starter Resource"
      : `${product.priceLabel} One-Time Product`;

  return (
    <Card tone="white" interactive className="flex flex-col">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">{product.pillarLabel}</Badge>
          <Badge variant={isFree ? "accent" : "navy"}>{product.priceLabel}</Badge>
        </div>

        <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div className="flex items-center gap-3">
            <IconBox
              icon={isService ? Wrench : FileText}
              variant="neutral"
              size="sm"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                {product.categoryName}
              </p>
              <p className="text-sm font-semibold text-[#0F172A]">{sublabel}</p>
            </div>
          </div>
        </div>

        <CardTitle className="mt-3 text-[#0F172A]">
          <Link
            href={detailHref}
            className="transition-colors duration-150 hover:text-[#2563EB]"
          >
            {product.name}
          </Link>
        </CardTitle>
        <CardDescription>{product.shortDescription}</CardDescription>
      </CardHeader>

      <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-[#475569]">
        {product.whatsIncludedSummary.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <CardFooter className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/categories/${product.categorySlug}`}
          className="text-xs font-semibold text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
        >
          Category: {product.categoryName}
        </Link>
        <Button href={detailHref} variant="primary" size="sm">
          View Details
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
}
