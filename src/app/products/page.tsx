import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Product Catalog — Digital Products, Software & Services",
  description:
    `Browse the ${brandConfig.name} multi-niche catalog across Digital Products, Software & SaaS, and Digital Services.`,
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Product Catalog — Digital Products, Software & Services",
    description:
      `Browse the ${brandConfig.name} multi-niche catalog across Digital Products, Software & SaaS, and Digital Services.`,
    url: "/products",
  },
};

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="compact" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products" },
              ]}
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[680px]">
                <Badge variant="primary" className="mb-4">
                  Platform Catalog
                </Badge>
                <h1 className="text-[2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem]">
                  Digital Products, Software &amp; Services
                </h1>
                <p className="mt-4 text-base leading-[1.65] text-[#475569] sm:text-lg">
                  Explore active digital resources and upcoming platform pillars.
                  HVAC is our first active niche, with additional verticals
                  scheduled across future catalog phases.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/categories" variant="primary" size="md">
                  Browse Categories
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button href="/offerings" variant="outline" size="md">
                  Core Offerings
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="white" spacing="default">
          <Container>
            <CatalogExplorer />
          </Container>
        </Section>

        <Section surface="soft" bordered spacing="compact">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <SectionHeader
                eyebrow="Multi-Niche Directory"
                title="Looking for a Specific Industry Track?"
                description="Browse all platform categories—from active HVAC resources to Website & Web Design and upcoming business tracks."
              />
              <Button href="/categories" variant="secondary" size="lg" className="self-start md:self-auto">
                Browse Categories
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
