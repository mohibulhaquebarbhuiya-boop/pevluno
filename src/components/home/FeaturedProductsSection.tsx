import { ArrowRight, Layers, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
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
import { ProductCard } from "@/components/catalog/ProductCard";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "@/data/catalog";

export function FeaturedProductsSection() {
  const featuredProducts = CATALOG_PRODUCTS.filter((item) => item.featured);
  const upcomingCategoryCount = CATALOG_CATEGORIES.filter(
    (category) => category.status === "Coming Soon"
  ).length;

  return (
    <Section id="products" surface="white">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Featured Digital Products"
            title="Featured Resources & Expandable Catalog"
            description="Explore currently available digital resources—starting with our active HVAC workflows—while the broader multi-niche catalog expands across additional industries."
          />
          <Button
            href="/products"
            variant="outline"
            size="md"
            className="self-start md:self-auto"
          >
            View Full Catalog
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}

          {/* Multi-niche expansion card keeping broad platform positioning */}
          <Card tone="soft" interactive className="flex flex-col">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="neutral">Multi-Niche Roadmap</Badge>
                <Badge variant="neutral">Coming Soon</Badge>
              </div>

              <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-3">
                  <IconBox icon={Layers} variant="accent" size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                      Additional Niches &amp; Pillars
                    </p>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Planned Catalog Expansion
                    </p>
                  </div>
                </div>
              </div>

              <CardTitle className="mt-3 text-[#0F172A]">
                Upcoming Niches, Software &amp; Services
              </CardTitle>
              <CardDescription>
                New digital product packs, focused SaaS tools, and implementation
                services for Dental, Plumbing, Roofing, Cleaning, and more.
              </CardDescription>
            </CardHeader>

            <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-[#475569]">
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{CATALOG_CATEGORIES.length} structured business categories</span>
              </li>
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>Digital Products, Software &amp; Services</span>
              </li>
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>Unified workflow &amp; documentation format</span>
              </li>
            </ul>

            <CardFooter className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#475569]">
                {upcomingCategoryCount} upcoming categories
              </span>
              <Button href="/categories" variant="outline" size="sm">
                Browse Categories
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
