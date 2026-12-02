import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Wrench } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import {
  CATALOG_CATEGORIES,
  getCategoryServiceOffering,
} from "@/data/catalog";

interface CategoryServicePageProps {
  params: Promise<{ slug: string; itemSlug: string }>;
}

export function generateStaticParams() {
  const paths: Array<{ slug: string; itemSlug: string }> = [];

  for (const category of CATALOG_CATEGORIES) {
    if (category.services) {
      for (const service of category.services) {
        paths.push({
          slug: category.slug,
          itemSlug: service.slug,
        });
      }
    }
  }

  return paths;
}

export async function generateMetadata({
  params,
}: CategoryServicePageProps): Promise<Metadata> {
  const { slug, itemSlug } = await params;
  const match = getCategoryServiceOffering(slug, itemSlug);

  if (!match) {
    return {
      title: "Service Not Found",
    };
  }

  const { category, service } = match;
  const title = `${service.name} — ${category.name}`;

  return {
    title,
    description: service.overview,
    alternates: {
      canonical: `/categories/${category.slug}/${service.slug}`,
    },
    openGraph: {
      title,
      description: service.overview,
      url: `/categories/${category.slug}/${service.slug}`,
    },
  };
}

export default async function CategoryServiceDetailPage({
  params,
}: CategoryServicePageProps) {
  const { slug, itemSlug } = await params;
  const match = getCategoryServiceOffering(slug, itemSlug);

  if (!match) {
    notFound();
  }

  const { category, service } = match;
  const relatedServices = (category.services ?? []).filter(
    (item) => item.id !== service.id
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="hero" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Categories", href: "/categories" },
                { label: category.name, href: `/categories/${category.slug}` },
                { label: service.name },
              ]}
            />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{service.pillarLabel}</Badge>
                  <Badge variant="neutral">{category.name}</Badge>
                  <Badge variant="accent">Service Offering</Badge>
                </div>

                <h1 className="max-w-[680px] text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem] lg:text-[2.875rem]">
                  {service.name}
                </h1>

                <p className="mt-5 max-w-[620px] text-base leading-[1.65] text-[#475569] sm:text-lg">
                  {service.overview}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    href={`/categories/${category.slug}#services`}
                    variant="primary"
                    size="lg"
                  >
                    Back to {category.name}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button href="/products" variant="outline" size="lg">
                    View Full Catalog
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card tone="soft" className="shadow-[var(--shadow-sm)]">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <IconBox icon={Wrench} variant="primary" size="md" />
                      <Badge variant="accent">Service Offering</Badge>
                    </div>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      Service Scope
                    </CardTitle>
                    <CardDescription>
                      Core deliverables and areas covered under this{" "}
                      {category.name} service.
                    </CardDescription>
                  </CardHeader>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5">
                    {service.scopePoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered>
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionHeader
                eyebrow={category.name}
                title={`More ${category.name} Services`}
                description="Explore the other service offerings within this category or return to the full catalog."
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  href={`/categories/${category.slug}`}
                  variant="outline"
                  size="md"
                >
                  {category.name} Category
                </Button>
                <Button href="/categories" variant="secondary" size="md">
                  All Categories
                </Button>
              </div>
            </div>

            {relatedServices.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {relatedServices.map((item) => {
                  const href = `/categories/${category.slug}/${item.slug}`;
                  return (
                    <Card
                      key={item.id}
                      tone="white"
                      interactive
                      padding="compact"
                      className="flex flex-col justify-between"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="accent">Service Offering</Badge>
                        </div>
                        <CardTitle className="mt-2 text-base text-[#0F172A]">
                          <Link
                            href={href}
                            className="transition-colors duration-150 hover:text-[#2563EB]"
                          >
                            {item.name}
                          </Link>
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {item.summary}
                        </CardDescription>
                      </CardHeader>
                      <CardFooter className="mt-4 pt-3">
                        <Button href={href} variant="ghost" size="sm" className="-ml-2">
                          View Service
                          <ArrowRight
                            className="h-4 w-4"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            ) : null}
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
