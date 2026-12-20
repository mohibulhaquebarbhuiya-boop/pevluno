import type { Metadata } from "next";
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
  CardFooter,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { offeringPillars } from "@/data/homepage";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: "Core Offerings — Digital Products, Software & Services",
  description:
    `Explore the three ${brandConfig.name} platform pillars: Digital Products, Software & SaaS, and Digital Services built for modern multi-niche businesses.`,
  alternates: {
    canonical: "/offerings",
  },
  openGraph: {
    title: "Core Offerings — Digital Products, Software & Services",
    description:
      `Explore the three ${brandConfig.name} platform pillars: Digital Products, Software & SaaS, and Digital Services built for modern multi-niche businesses.`,
    url: "/offerings",
  },
};

export default function OfferingsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="compact" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Offerings" },
              ]}
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[680px]">
                <Badge variant="primary" className="mb-4">
                  Platform Architecture
                </Badge>
                <h1 className="text-[2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[2.625rem]">
                  Three Core Pillars Built Under One System
                </h1>
                <p className="mt-4 text-base leading-[1.65] text-[#475569] sm:text-lg">
                  {brandConfig.name} brings together ready-to-use digital products,
                  focused SaaS software tools, and practical digital services
                  across multiple business niches.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/products" variant="primary" size="md">
                  Browse Catalog
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button href="/categories" variant="outline" size="md">
                  Browse Categories
                </Button>
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered spacing="default">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {offeringPillars.map((pillar) => (
                <Card
                  key={pillar.id}
                  id={pillar.id}
                  tone="white"
                  interactive
                  className="flex flex-col"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                      <IconBox
                        icon={pillar.icon}
                        variant={pillar.accentTone}
                        size="md"
                      />
                      <div className="flex flex-wrap items-center justify-end gap-1.5">
                        <Badge variant="neutral">{pillar.tag}</Badge>
                        <Badge
                          variant={
                            pillar.status === "Coming Soon" ? "neutral" : "accent"
                          }
                        >
                          {pillar.status}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      {pillar.title}
                    </CardTitle>
                    <CardDescription>{pillar.description}</CardDescription>
                  </CardHeader>

                  <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-[#E2E8F0] pt-5">
                    {pillar.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]"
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

                  <CardFooter className="flex items-center justify-between">
                    <Button
                      href={
                        pillar.id === "digital-products"
                          ? "/categories/digital-products"
                          : pillar.id === "software-saas"
                            ? "/categories"
                            : "/products"
                      }
                      variant="ghost"
                      size="sm"
                      className="-ml-2"
                    >
                      {pillar.id === "digital-products"
                        ? "Explore Digital Products"
                        : pillar.id === "software-saas"
                          ? "Explore category roadmap"
                          : "View available catalog"}
                      <ArrowRight
                        className="h-4 w-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section surface="white" spacing="compact">
          <Container>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <SectionHeader
                eyebrow="Active Niche Highlight"
                title="Explore Current HVAC Workflows & Services"
                description="HVAC is the first active category on the platform, featuring both digital workflow packs and a complimentary website checkup."
              />
              <Button
                href="/categories/hvac"
                variant="primary"
                size="lg"
                className="self-start md:self-auto"
              >
                Open HVAC Category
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
