import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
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
import { CategoryServiceCard } from "@/components/catalog/CategoryServiceCard";
import { DigitalProductGroupCard } from "@/components/catalog/DigitalProductGroupCard";
import {
  CATALOG_CATEGORIES,
  getCategoryBySlug,
  getProductsByCategory,
  getProductsByPillar,
} from "@/data/catalog";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const isProductGroupCategory = Boolean(category.productGroups?.length);
  const isServiceCategory =
    category.categoryGroup === "service" &&
    category.status === "Active" &&
    !isProductGroupCategory;
  const title = isProductGroupCategory
    ? category.name
    : isServiceCategory
      ? `${category.name} Services`
      : `${category.name} — Digital Products & Workflows`;

  return {
    title,
    description: category.overview,
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
    openGraph: {
      title,
      description: category.overview,
      url: `/categories/${category.slug}`,
    },
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(category.slug);
  const services = category.services ?? [];
  const productGroups = category.productGroups ?? [];
  const isActive = category.status === "Active";
  const isDigitalProductsCategory = isActive && productGroups.length > 0;
  const activeDigitalProducts = isDigitalProductsCategory
    ? getProductsByPillar("digital-products")
    : [];
  const isServiceCategory = category.categoryGroup === "service";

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
                { label: category.name },
              ]}
            />

            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-2">
                  <Badge variant={isActive ? "accent" : "neutral"}>
                    {isActive
                      ? isDigitalProductsCategory
                        ? "Active Business Category"
                        : isServiceCategory
                          ? "Active Service Category"
                          : "Active Industry Category"
                      : "Coming Soon"}
                  </Badge>
                  <Badge variant="primary">
                    {isDigitalProductsCategory
                      ? "Top-Level Business Category"
                      : isServiceCategory
                        ? "Top-Level Service Category"
                        : "Industry Category"}
                  </Badge>
                </div>

                <h1 className="max-w-[680px] text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem] lg:text-[2.875rem]">
                  {isDigitalProductsCategory
                    ? category.name
                    : isServiceCategory && isActive
                      ? `${category.name} Services`
                      : `${category.name} Digital Products & Workflows`}
                </h1>

                <p className="mt-5 max-w-[620px] text-base leading-[1.65] text-[#475569] sm:text-lg">
                  {category.overview}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {isDigitalProductsCategory ? (
                    <Button href="#product-groups" variant="primary" size="lg">
                      Explore Product Groups ({productGroups.length})
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  ) : isActive && services.length > 0 ? (
                    <Button href="#services" variant="primary" size="lg">
                      View Services ({services.length})
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  ) : isActive && products.length > 0 ? (
                    <Button href="#category-products" variant="primary" size="lg">
                      View {category.name} Products ({products.length})
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button href="/products" variant="primary" size="lg">
                      View Active Catalog
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  )}
                  <Button href="/categories" variant="outline" size="lg">
                    Browse All Categories
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <Card tone="soft" className="shadow-[var(--shadow-sm)]">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <IconBox
                        icon={category.icon}
                        variant={isActive ? "primary" : "neutral"}
                        size="md"
                      />
                      <Badge variant={isActive ? "accent" : "neutral"}>
                        {category.status}
                      </Badge>
                    </div>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      {isActive
                        ? isDigitalProductsCategory
                          ? "Product Architecture"
                          : isServiceCategory
                            ? "Core Service Areas"
                            : "Category Focus Areas"
                        : "Planned Scope"}
                    </CardTitle>
                    <CardDescription>
                      {isActive
                        ? isDigitalProductsCategory
                          ? "Practical, ready-to-use digital resources organized for businesses and marketers."
                          : isServiceCategory
                            ? `Core capabilities included in the ${category.name} service category.`
                            : `Structured workflow areas covered within the ${category.name} catalog.`
                        : `Planned workflow and template tracks for ${category.name} when published.`}
                    </CardDescription>
                  </CardHeader>

                  <ul className="mt-5 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5">
                    {category.plannedTracks.map((track) => (
                      <li
                        key={track}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0F172A]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{track}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        {isDigitalProductsCategory ? (
          <>
            <Section id="product-groups" surface="soft" bordered>
              <Container>
                <SectionHeader
                  eyebrow={category.name}
                  title="Digital Product Groups"
                  description="Structured product tracks for businesses and marketers—separate from Website & Web Design services and Industry Niches."
                />
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {productGroups.map((group) => (
                    <DigitalProductGroupCard key={group.id} group={group} />
                  ))}
                </div>
              </Container>
            </Section>

            {activeDigitalProducts.length > 0 ? (
              <Section
                id="active-digital-products"
                surface="white"
                className="border-b border-[#E2E8F0]"
              >
                <Container>
                  <SectionHeader
                    eyebrow="Available Now"
                    title="Currently Available Digital Products"
                    description="Existing AI Marketing Workflows products ready to review now while additional Digital Products groups roll out."
                  />
                  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {activeDigitalProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </Container>
              </Section>
            ) : null}
          </>
        ) : isActive && services.length > 0 ? (
          <Section id="services" surface="soft" bordered>
            <Container>
              <SectionHeader
                eyebrow={category.name}
                title={`${category.name} Services`}
                description="Review our core website and web design service offerings below. Select any service to inspect its scope and overview."
              />
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <CategoryServiceCard
                    key={service.id}
                    categorySlug={category.slug}
                    categoryName={category.name}
                    service={service}
                  />
                ))}
              </div>
            </Container>
          </Section>
        ) : isActive && products.length > 0 ? (
          <Section id="category-products" surface="soft" bordered>
            <Container>
              <SectionHeader
                eyebrow={`${category.name} Catalog`}
                title={`Available ${category.name} Digital Products`}
                description="Select a product below to review what is included, who it is for, and how to access it."
              />
              <div
                className={
                  products.length >= 3
                    ? "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                    : "mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
                }
              >
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </Container>
          </Section>
        ) : (
          <Section surface="soft" bordered>
            <Container size="narrow">
              <Card tone="white" className="text-center">
                <div className="mx-auto max-w-[540px] py-4">
                  <Badge variant="neutral">Coming Soon</Badge>
                  <h2 className="mt-3 text-xl font-bold text-[#0F172A] sm:text-2xl">
                    {category.name} Resources Are In Planned Rollout
                  </h2>
                  <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#475569]">
                    No products have been published under {category.name} yet. In the
                    meantime, you can explore our active services and products across
                    the catalog.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button href="/products" variant="primary" size="md">
                      View Active Catalog
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                    <Button href="/categories/website-web-design" variant="outline" size="md">
                      Website &amp; Web Design
                    </Button>
                  </div>
                </div>
              </Card>
            </Container>
          </Section>
        )}

        <Section surface="white" spacing="compact">
          <Container>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <SectionHeader
                eyebrow="Platform Navigation"
                title="Explore Additional Categories & Offerings"
                description="Return to the full category directory or review all catalog offerings."
              />
              <div className="flex flex-wrap gap-3">
                <Button href="/categories" variant="outline" size="md">
                  All Categories
                </Button>
                <Button href="/products" variant="secondary" size="md">
                  All Products
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
