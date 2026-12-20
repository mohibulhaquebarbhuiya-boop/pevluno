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
              Digital Solutions for Small Businesses
            </Badge>

            <h1 className="max-w-[680px] text-[2.25rem] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#0F172A] sm:text-[2.875rem] lg:text-[3.25rem]">
              Practical Digital Solutions for Small Businesses
            </h1>

            <p className="mt-5 max-w-[580px] text-base leading-[1.65] text-[#475569] sm:text-lg">
              PEVLUNO provides practical digital products, website services,
              marketing support, and implementation solutions for small
              businesses.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href="/products/free-website-and-online-marketing-checkup"
                variant="primary"
                size="lg"
              >
                Get Your Free Checkup
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button href="/categories/website-web-design" variant="outline" size="lg">
                Explore Web Design
              </Button>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Free Website Checkup
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Practical website &amp; visibility review by email
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  Web Design Services
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Mobile-friendly sites, redesigns &amp; landing pages
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">
                  AI Marketing Workflows
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                  Ready-to-use HVAC packs &amp; practical guides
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
