import Link from "next/link";
import { ArrowRight, Check, Globe, Megaphone } from "lucide-react";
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

const checkupHighlights = [
  "Website clarity, mobile usability & call-to-action check",
  "Basic online visibility & local presence review",
  "Short list of practical improvements sent by email",
];

export function FeaturedProductsSection() {
  const websiteCategory = CATALOG_CATEGORIES.find(
    (category) => category.slug === "website-web-design"
  );
  const workflowProducts = CATALOG_PRODUCTS.filter(
    (product) => product.id !== "free-website-marketing-checkup"
  );

  return (
    <Section id="offerings" surface="soft" bordered>
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Available Today"
            title="Core Services & Active Digital Products"
            description="Start with a complimentary review of your current website and online marketing, explore mobile-friendly Web Design services, or browse ready-to-use HVAC AI workflows."
          />
          <Button
            href="/products"
            variant="outline"
            size="md"
            className="self-start md:self-auto"
          >
            View All Products
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        {/* Two flagship offers: Free Website Checkup & Web Design Services */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card tone="white" interactive className="flex flex-col">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="accent">Free Lead Review</Badge>
                <Badge variant="neutral">Small Businesses</Badge>
              </div>

              <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-3">
                  <IconBox icon={Megaphone} variant="accent" size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                      Digital Service &bull; No Obligation
                    </p>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      Delivered by Email in 2&ndash;3 Business Days
                    </p>
                  </div>
                </div>
              </div>

              <CardTitle className="mt-3 text-[#0F172A]">
                <Link
                  href="/products/free-website-and-online-marketing-checkup"
                  className="transition-colors duration-150 hover:text-[#2563EB]"
                >
                  Free Website &amp; Online Marketing Checkup
                </Link>
              </CardTitle>
              <CardDescription>
                Find out what may be holding your website and online presence
                back. Get a practical review of your website, visibility, user
                experience, and basic online marketing setup.
              </CardDescription>
            </CardHeader>

            <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-sm text-[#475569]">
              {checkupHighlights.map((item) => (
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
              <span className="text-xs font-medium text-[#475569]">
                Available for small businesses across multiple industries.
              </span>
              <Button
                href="/products/free-website-and-online-marketing-checkup"
                variant="primary"
                size="sm"
              >
                Get Your Free Checkup
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>

          {websiteCategory ? (
            <Card tone="white" interactive className="flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="primary">Main Service Offer</Badge>
                  <Badge variant="accent">
                    {websiteCategory.services?.length ?? 0} Core Services
                  </Badge>
                </div>

                <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-3">
                    <IconBox icon={Globe} variant="primary" size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                        {websiteCategory.name}
                      </p>
                      <p className="text-sm font-semibold text-[#0F172A]">
                        Mobile-Friendly Business Websites
                      </p>
                    </div>
                  </div>
                </div>

                <CardTitle className="mt-3 text-[#0F172A]">
                  <Link
                    href={`/categories/${websiteCategory.slug}`}
                    className="transition-colors duration-150 hover:text-[#2563EB]"
                  >
                    Web Design Services
                  </Link>
                </CardTitle>
                <CardDescription>
                  Professional business websites, redesigns, landing pages,
                  contact forms, and ongoing website updates built for small
                  businesses.
                </CardDescription>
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
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-[#475569] transition-colors duration-150 hover:text-[#2563EB]"
                >
                  Request a Quote
                </Link>
                <Button
                  href={`/categories/${websiteCategory.slug}`}
                  variant="primary"
                  size="sm"
                >
                  Explore Web Design
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
              </CardFooter>
            </Card>
          ) : null}
        </div>

        {/* Active Digital Workflow Packs */}
        <div id="products" className="mt-10">
          <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.08em] text-[#475569]">
            Active Digital Workflow Packs
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {workflowProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
