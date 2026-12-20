import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Layers, Mail, ShieldCheck, Users } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ConfigurableActionBlock } from "@/components/catalog/ConfigurableActionBlock";
import { FreeWorkflowsActionBlock } from "@/components/catalog/FreeWorkflowsActionBlock";

export interface ProductDetailTemplateProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
}

const CHECKUP_SAMPLE_ITEMS = [
  "Website clarity: Make the main service and primary call-to-action easier to understand.",
  "Mobile experience: Improve spacing, readability, and button visibility on smaller screens.",
  "Local conversion: Make phone, contact, and location information easier for visitors to find.",
] as const;

const CHECKUP_INDUSTRY_EXAMPLES = [
  "HVAC",
  "Dental",
  "Plumbing",
  "Roofing",
  "Cleaning",
  "Painting",
  "Auto Repair",
  "Real Estate",
  "Salons",
  "Other local businesses",
] as const;

/**
 * Reusable Phase 2 product detail template supporting Digital Products,
 * Software & SaaS, and Digital Services without page-specific visual drift.
 */
export function ProductDetailTemplate({
  product,
  relatedProducts,
}: ProductDetailTemplateProps) {
  const isFree = product.priceType === "Free";
  const isCheckup = product.id === "free-website-marketing-checkup";

  return (
    <>
      {/* Product Hero */}
      <Section surface="white" spacing="hero" className="border-b border-[#E2E8F0]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Categories", href: "/categories" },
              { label: product.categoryName, href: `/categories/${product.categorySlug}` },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {!isCheckup ? (
                  <Badge variant="primary">{product.pillarLabel}</Badge>
                ) : null}
                <Badge variant="neutral">
                  {isCheckup ? "Small Businesses" : product.categoryName}
                </Badge>
                <Badge variant={isFree ? "accent" : "navy"}>
                  {isCheckup
                    ? "Free Service"
                    : isFree
                      ? "Free Resource"
                      : `Price: ${product.priceLabel}`}
                </Badge>
              </div>

              <h1 className="max-w-[680px] text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem] lg:text-[2.875rem]">
                {product.name}
              </h1>

              <p className="mt-5 max-w-[620px] text-base leading-[1.65] text-[#475569] sm:text-lg">
                {product.fullDescription}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#access" variant="primary" size="lg">
                  {product.ctaLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button
                  href={`/categories/${product.categorySlug}`}
                  variant="outline"
                  size="lg"
                >
                  Back to {product.categoryName} Category
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card tone="soft" className="shadow-[var(--shadow-sm)]">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                      Product Overview
                    </p>
                    <p className="mt-1 text-base font-bold text-[#0F172A]">
                      {isCheckup
                        ? "Free Service \u2022 Multi-Industry"
                        : `${product.pillarLabel} \u2022 ${product.categoryName}`}
                    </p>
                  </div>
                  <span className="text-2xl font-extrabold text-[#0F172A]">
                    {product.priceLabel}
                  </span>
                </div>

                <ul className="mt-5 flex flex-col gap-3">
                  {product.whatsIncludedSummary.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                  <Button href="/products" variant="ghost" size="sm" className="-ml-2">
                    Browse all catalog products
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      {/* Who It Is For */}
      <Section surface="soft" bordered>
        <Container>
          <SectionHeader
            eyebrow="Who It Is For"
            title={
              isCheckup
                ? "Designed for Small Business Owners & Local Teams"
                : `Designed for ${product.categoryName} Teams & Operators`
            }
            description={
              isCheckup
                ? "Written in plain American English, with clear next steps you can act on."
                : "Built in plain American English so owners, office managers, and team members can apply the material directly."
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {product.whoItIsFor.map((audience) => (
              <Card key={audience.title} tone="white">
                <CardHeader>
                  <IconBox icon={Users} variant="primary" size="md" />
                  <CardTitle className="mt-3 text-[#0F172A]">
                    {audience.title}
                  </CardTitle>
                  <CardDescription>{audience.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          {isCheckup ? (
            <Card tone="white" padding="compact" className="mt-8">
              <p className="text-sm font-semibold text-[#0F172A] sm:text-base">
                Available for small businesses across multiple industries.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                This complimentary review is open to local service and small
                businesses regardless of industry—while dedicated industry workflow
                packs continue expanding in phases.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {CHECKUP_INDUSTRY_EXAMPLES.map((industry) => (
                  <Badge key={industry} variant="neutral">
                    {industry}
                  </Badge>
                ))}
              </div>
            </Card>
          ) : null}
        </Container>
      </Section>

      {/* What Is Included / Contents */}
      <Section surface="white">
        <Container>
          <SectionHeader
            eyebrow={isCheckup ? "What We Review" : "Contents & Structure"}
            title={product.contentsTitle}
            description={product.contentsSubtitle}
          />

          <div
            className={
              product.contentModules.length === 2
                ? "mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
                : "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            }
          >
            {product.contentModules.map((moduleItem) => (
              <Card key={moduleItem.id} tone="white" className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <IconBox icon={Layers} variant="accent" size="sm" />
                    <Badge variant="neutral">{moduleItem.label}</Badge>
                  </div>
                  <CardTitle className="mt-3 text-[#0F172A]">
                    {moduleItem.title}
                  </CardTitle>
                  <CardDescription>{moduleItem.description}</CardDescription>
                </CardHeader>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[#E2E8F0] pt-5">
                  {moduleItem.bulletPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {moduleItem.inputNote || moduleItem.outputNote ? (
                  <div className="mt-5 space-y-2 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                    {moduleItem.inputNote ? (
                      <p>
                        <strong className="font-semibold text-[#0F172A]">
                          Input Needed:{" "}
                        </strong>
                        {moduleItem.inputNote}
                      </p>
                    ) : null}
                    {moduleItem.outputNote ? (
                      <p>
                        <strong className="font-semibold text-[#0F172A]">
                          Output Format:{" "}
                        </strong>
                        {moduleItem.outputNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </Card>
            ))}
          </div>

          {isCheckup ? (
            <Card tone="soft" className="mt-10">
              <div className="max-w-3xl">
                <h3 className="text-lg font-bold text-[#0F172A] sm:text-xl">
                  Sample Checkup
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Here&rsquo;s an example of the kind of practical feedback you
                  may receive:
                </p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {CHECKUP_SAMPLE_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  This is an example only. Your actual checkup will be based on
                  your website.
                </p>
              </div>
            </Card>
          ) : null}
        </Container>
      </Section>

      {/* Access / Purchase Destination Placeholder CTA */}
      <Section id="access" surface="soft" bordered>
        <Container size="narrow">
          <SectionHeader
            eyebrow="Get Started"
            title={product.ctaLabel}
            description={product.ctaDescription}
          />
          <div className="mt-8">
            {product.id === "free-hvac-workflows" ? (
              <FreeWorkflowsActionBlock
                ctaLabel={product.ctaLabel}
                priceLabel={product.priceLabel}
                secondaryHref={`/categories/${product.categorySlug}`}
                secondaryLabel={`All ${product.categoryName} Resources`}
              />
            ) : product.actionDestinationKey ? (
              <ConfigurableActionBlock
                destinationKey={product.actionDestinationKey}
                ctaLabel={product.ctaLabel}
                priceLabel={product.priceLabel}
                placeholderNote={product.placeholderDestinationNote ?? ""}
                actionHeading={product.accessSectionTitle}
                secondaryHref={`/categories/${product.categorySlug}`}
                secondaryLabel={`All ${product.categoryName} Resources`}
              />
            ) : null}
          </div>

          {isCheckup ? (
            <p className="mt-4 text-xs leading-relaxed text-[#475569] sm:text-sm">
              Privacy: We collect your email address and website URL only to
              review your website and send your checkup results. Your information
              will not be used for unrelated marketing. See our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-[#2563EB] underline-offset-2 transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
              >
                Privacy Policy
              </Link>{" "}
              for more details.
            </p>
          ) : null}

          {isCheckup ? (
            <Card tone="white" padding="compact" className="mt-6">
              <div className="flex items-start gap-4">
                <IconBox icon={ShieldCheck} variant="primary" size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#2563EB]">
                    Reviewed By
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#0F172A] sm:text-lg">
                    PEVLUNO Review Team
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    We review websites and online marketing basics with a
                    practical focus on clear, actionable improvements for small
                    businesses.
                  </p>
                  <p className="mt-2.5 text-sm font-medium text-[#0F172A]">
                    Contact:{" "}
                    <a
                      href="mailto:hello@pevluno.com"
                      className="text-[#2563EB] transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                    >
                      hello@pevluno.com
                    </a>
                  </p>
                </div>
              </div>
            </Card>
          ) : null}
        </Container>
      </Section>

      {/* Product FAQ */}
      {product.faqs.length > 0 ? (
        <Section surface="white">
          <Container size="narrow">
            <SectionHeader
              eyebrow="Frequently Asked Questions"
              title="Common Questions About This Resource"
            />
            <div className="mt-10 flex flex-col gap-4">
              {product.faqs.map((faq) => (
                <Card key={faq.id} tone="soft" padding="compact">
                  <CardHeader>
                    <CardTitle as="h3" className="text-base text-[#0F172A] sm:text-lg">
                      {faq.question}
                    </CardTitle>
                    <CardDescription>{faq.answer}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Related Category & Products (prevents dead ends) */}
      <Section surface="soft" bordered>
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Continue Exploring"
              title={`Related ${product.categoryName} & Platform Resources`}
              description={`Compare related ${product.categoryName} resources or return to the full multi-niche catalog.`}
            />
            <div className="flex flex-wrap gap-3">
              <Button href={`/categories/${product.categorySlug}`} variant="outline" size="md">
                {product.categoryName} Category
              </Button>
              <Button href="/products" variant="secondary" size="md">
                Full Catalog
              </Button>
            </div>
          </div>

          {relatedProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      {/* Checkup Review & Delivery */}
      {isCheckup ? (
        <Section surface="white" spacing="compact">
          <Container size="narrow">
            <Card tone="soft" padding="default">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <IconBox icon={Mail} variant="primary" size="md" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                    Reviewed &amp; Delivered by PEVLUNO
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                    Your checkup is reviewed by the PEVLUNO digital marketing
                    team and delivered by email.
                  </p>
                  <div className="mt-4 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-sm leading-relaxed text-[#475569]">
                    <p className="font-semibold text-[#0F172A]">
                      Typical turnaround:
                    </p>
                    <p className="mt-1">
                      Most checkup results are delivered within{" "}
                      <strong className="font-semibold text-[#0F172A]">
                        2&ndash;3 business days
                      </strong>{" "}
                      after your request is received.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
