import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { HeroWorkspacePreview } from "@/components/home/HeroWorkspacePreview";

export function HeroSection() {
  return (
    <Section surface="white" spacing="hero" className="border-b border-[#E2E8F0]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="animate-fade-up lg:col-span-7">
            <Badge variant="primary" className="mb-5">
              Multi-Pillar Digital Business Platform
            </Badge>

            <h1 className="max-w-[680px] text-[2.25rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[2.875rem] lg:text-[3.25rem]">
              Digital Products, Software, Web Design &amp; Services for Businesses
            </h1>

            <p className="mt-5 max-w-[580px] text-base leading-[1.65] text-[#475569] sm:text-lg">
              A unified platform bringing together practical digital products, upcoming
              SaaS tools, dedicated website &amp; web design, digital marketing workflows,
              implementation support, and expanding industry niches.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/products" variant="primary" size="lg">
                Explore Catalog
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button href="/categories" variant="outline" size="lg">
                Browse Categories
              </Button>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Digital Products</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Workflows, templates &amp; playbooks
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Software &amp; SaaS</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Upcoming browser-based tools
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Website &amp; Web Design</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Dedicated website services
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Digital Marketing</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Marketing checkups &amp; workflows
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Implementation &amp; Setup</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Configuration &amp; onboarding support
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">Industry Niches</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  HVAC active &amp; expanding verticals
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroWorkspacePreview />
          </div>
        </div>
      </Container>
    </Section>
  );
}
