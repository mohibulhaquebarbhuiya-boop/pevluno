import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Layers,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductCard } from "@/components/catalog/ProductCard";
import { getActionDestinationUrl } from "@/config/site";
import {
  getProductBySlug,
  getRelatedProducts,
} from "@/data/catalog";

const FREE_OFFER_SLUG = "2-free-ai-marketing-workflows-for-hvac-companies";
const FREE_OFFER_PDF_PATH =
  "/downloads/pevluno-2-free-ai-marketing-workflows-hvac.pdf";

export const metadata: Metadata = {
  title: "2 Free AI Marketing Workflows for HVAC Companies",
  description:
    "Download 2 Free AI Marketing Workflows for HVAC Companies: GBP Content and New Lead Follow-Up in plain American English.",
  alternates: {
    canonical: "/free-ai-marketing-workflows-hvac",
  },
  openGraph: {
    title: "2 Free AI Marketing Workflows for HVAC Companies",
    description:
      "Download 2 Free AI Marketing Workflows for HVAC Companies: GBP Content and New Lead Follow-Up in plain American English.",
    url: "/free-ai-marketing-workflows-hvac",
  },
};

export default function FreeAiMarketingWorkflowsHvacPage() {
  const product = getProductBySlug(FREE_OFFER_SLUG);

  if (!product) {
    notFound();
  }

  const pdfUrl =
    getActionDestinationUrl(product.actionDestinationKey) || FREE_OFFER_PDF_PATH;
  const relatedProducts = getRelatedProducts(product.id, product.categorySlug);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <Section
          surface="white"
          spacing="hero"
          className="border-b border-[#E2E8F0]"
        >
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Categories", href: "/categories" },
                {
                  label: product.categoryName,
                  href: `/categories/${product.categorySlug}`,
                },
                { label: product.name },
              ]}
            />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{product.pillarLabel}</Badge>
                  <Badge variant="neutral">{product.categoryName}</Badge>
                  <Badge variant="accent">Free Resource</Badge>
                </div>

                <h1 className="max-w-[680px] text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem] lg:text-[2.875rem]">
                  {product.name}
                </h1>

                <p className="mt-5 max-w-[620px] text-base leading-[1.65] text-[#475569] sm:text-lg">
                  {product.fullDescription}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="lg"
                  >
                    Get Free PDF Workflows
                    <ExternalLink
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                  <Button
                    href={pdfUrl}
                    download="PEVLUNO_2_Free_AI_Marketing_Workflows_for_HVAC_Companies.pdf"
                    variant="outline"
                    size="lg"
                  >
                    Download PDF
                    <Download
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card tone="soft" className="shadow-[var(--shadow-sm)]">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                        Free Starter Resource
                      </p>
                      <p className="mt-1 text-base font-bold text-[#0F172A]">
                        {product.pillarLabel} &bull; {product.categoryName}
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
                    <Button
                      href={`/categories/${product.categorySlug}`}
                      variant="ghost"
                      size="sm"
                      className="-ml-2"
                    >
                      Back to {product.categoryName} Category
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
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
              title={`Designed for ${product.categoryName} Teams & Operators`}
              description="Built in plain American English so owners, office managers, and team members can apply the material directly."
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
          </Container>
        </Section>

        {/* What Is Included */}
        <Section surface="white">
          <Container>
            <SectionHeader
              eyebrow="Contents & Structure"
              title={product.contentsTitle}
              description={product.contentsSubtitle}
            />

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {product.contentModules.map((moduleItem) => (
                <Card
                  key={moduleItem.id}
                  tone="white"
                  className="flex flex-col"
                >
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
          </Container>
        </Section>

        {/* Direct PDF Download CTA */}
        <Section id="access" surface="soft" bordered>
          <Container size="narrow">
            <SectionHeader
              eyebrow="Get Free Access"
              title="Download 2 Free AI Marketing Workflows for HVAC Companies"
              description="Open or download the complete PDF guide immediately—no account or subscription required."
            />
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                <div>
                  <Badge variant="accent">PDF Ready</Badge>
                  <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                    2 Free AI Marketing Workflows for HVAC Companies (PDF)
                  </h3>
                </div>
                <span className="text-2xl font-extrabold tracking-[-0.02em] text-[#0F172A]">
                  Free
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                >
                  Open Free PDF
                  <ExternalLink
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
                <Button
                  href={pdfUrl}
                  download="PEVLUNO_2_Free_AI_Marketing_Workflows_for_HVAC_Companies.pdf"
                  variant="outline"
                  size="lg"
                >
                  Download PDF
                  <Download
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        {/* Related Resources */}
        <Section surface="white">
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                eyebrow="Continue Exploring"
                title={`Related ${product.categoryName} & Platform Resources`}
                description={`Compare related ${product.categoryName} resources or return to the full multi-niche catalog.`}
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  href={`/categories/${product.categorySlug}`}
                  variant="outline"
                  size="md"
                >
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
      </main>
      <Footer />
    </div>
  );
}
