import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CategoryCard } from "@/components/catalog/CategoryCard";
import { CATALOG_CATEGORIES, getProductsByCategory } from "@/data/catalog";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Browse Categories — Services & Industry Niches",
  description:
    `Explore top-level service and business categories such as Website & Web Design alongside industry categories including HVAC, Dental, Plumbing, Roofing, Cleaning, and Real Estate.`,
  alternates: {
    canonical: "/categories",
  },
  openGraph: {
    title: "Browse Categories — Services & Industry Niches",
    description:
      `Explore top-level service and business categories such as Website & Web Design alongside industry categories including HVAC, Dental, Plumbing, Roofing, Cleaning, and Real Estate.`,
    url: "/categories",
  },
};

export default function CategoriesPage() {
  const serviceCategories = CATALOG_CATEGORIES.filter(
    (category) => category.categoryGroup === "service"
  );
  const industryCategories = CATALOG_CATEGORIES.filter(
    (category) => category.categoryGroup === "industry"
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="compact" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Categories" },
              ]}
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[680px]">
                <Badge variant="primary" className="mb-4">
                  Platform Directory
                </Badge>
                <h1 className="text-[2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem]">
                  Browse Business &amp; Industry Categories
                </h1>
                <p className="mt-4 text-base leading-[1.65] text-[#475569] sm:text-lg">
                  {brandConfig.name} separates top-level business and service
                  categories—including Website &amp; Web Design—from specific
                  industry categories such as HVAC and upcoming local verticals.
                </p>
              </div>
              <Button href="/products" variant="outline" size="md" className="self-start lg:self-auto">
                View All Products
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered spacing="default">
          <Container>
            <div className="space-y-14">
              <div>
                <h2 className="mb-6 text-xl font-bold tracking-[-0.015em] text-[#0F172A] sm:text-2xl">
                  Business &amp; Service Categories
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {serviceCategories.map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      productCount={getProductsByCategory(category.slug).length}
                    />
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-12">
                <h2 className="mb-6 text-xl font-bold tracking-[-0.015em] text-[#0F172A] sm:text-2xl">
                  Industry Categories
                </h2>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {industryCategories.map((category) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      productCount={getProductsByCategory(category.slug).length}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="white" spacing="compact">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <SectionHeader
                eyebrow="Active Categories"
                title="Explore Website & Web Design or HVAC Workflows"
                description="Review our five Website & Web Design services or start with active HVAC AI marketing workflow resources."
              />
              <div className="flex flex-wrap gap-3 self-start md:self-auto">
                <Button href="/categories/website-web-design" variant="primary" size="lg">
                  Website &amp; Web Design
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button href="/categories/hvac" variant="outline" size="lg">
                  HVAC Category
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
