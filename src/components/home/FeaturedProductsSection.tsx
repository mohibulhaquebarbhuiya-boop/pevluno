import Link from "next/link";
import { ArrowRight, Globe, Layers, Check } from "lucide-react";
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
  const websiteCategory = CATALOG_CATEGORIES.find(
    (category) => category.slug === "website-web-design"
  );
  const upcomingCategories = CATALOG_CATEGORIES.filter(
    (category) => category.status === "Coming Soon"
  );

  return (
    <Section id="products" surface="white">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Active Offerings & Roadmap"
            title="Active Products, Checkups & Service Tracks"
            description="Start with our currently available digital workflows and complimentary website checkup, explore dedicated Website & Web Design services, or review upcoming pillars marked Coming Soon."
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

        {/* All three currently active catalog items (Free Workflows, $9 Workflows, Free Checkup) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CATALOG_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Active Website & Web Design service category + Coming Soon multi-niche roadmap */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {websiteCategory ? (
            <Card tone="soft" interactive className="flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary">Separate Service Category</Badge>
                  <Badge variant="accent">
                    {websiteCategory.services?.length ?? 0} Services Active
                  </Badge>
                </div>

                <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-3">
                    <IconBox icon={Globe} variant="primary" size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                        {websiteCategory.name}
                      </p>
                      <p className="text-sm font-semibold text-[#0F172A]">
                        Active Business &amp; Service Category
                      </p>
                    </div>
                  </div>
                </div>

                <CardTitle className="mt-3 text-[#0F172A]">
                  {websiteCategory.name} Services
                </CardTitle>
                <CardDescription>{websiteCategory.summary}</CardDescription>
              </CardHeader>

              {websiteCategory.services && websiteCategory.services.length > 0 ? (
                <ul className="mt-5 grid flex-1 grid-cols-1 gap-2 text-sm text-[#475569] sm:grid-cols-2">
                  {websiteCategory.services.map((service) => (
                    <li key={service.id} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <Link
                        href={`/categories/${websiteCategory.slug}/${service.slug}`}
                        className="transition-colors duration-150 hover:text-[#2563EB]"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}

              <CardFooter className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#475569]">
                  Available across all industries
                </span>
                <Button
                  href={`/categories/${websiteCategory.slug}`}
                  variant="primary"
                  size="sm"
                >
                  View Web Design Services
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
              </CardFooter>
            </Card>
          ) : null}

          <Card tone="soft" interactive className="flex flex-col">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="neutral">Platform Expansion</Badge>
                <Badge variant="neutral">Coming Soon</Badge>
              </div>

              <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] p-4">
                <div className="flex items-center gap-3">
                  <IconBox icon={Layers} variant="accent" size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                      Upcoming Pillars &amp; Verticals
                    </p>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Planned Multi-Niche Rollout
                    </p>
                  </div>
                </div>
              </div>

              <CardTitle className="mt-3 text-[#0F172A]">
                Software &amp; SaaS, Templates &amp; Industry Niches
              </CardTitle>
              <CardDescription>
                Future catalog phases expand Software &amp; SaaS utilities, setup
                services, cross-industry templates, and additional local verticals.
              </CardDescription>
            </CardHeader>

            <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-[#475569]">
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>Software &amp; SaaS utilities (Coming Soon)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>AI Marketing &amp; Business Templates (Coming Soon)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>
                  {upcomingCategories.length} upcoming categories including Dental,
                  Plumbing, Roofing, Cleaning &amp; Real Estate
                </span>
              </li>
            </ul>

            <CardFooter className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#475569]">
                {upcomingCategories.length} categories marked Coming Soon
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
