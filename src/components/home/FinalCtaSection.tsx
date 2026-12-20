import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function FinalCtaSection() {
  return (
    <Section id="get-started" surface="white">
      <Container>
        <div className="rounded-[var(--radius-xl)] border border-[#0B1220] bg-[#0B1220] px-6 py-12 text-[#FFFFFF] shadow-[var(--shadow-lg)] sm:px-10 sm:py-14 lg:px-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-[600px]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14B8A6]">
                Get Started With PEVLUNO
              </p>
              <h2 className="mt-3 text-[1.75rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#FFFFFF] sm:text-[2.125rem]">
                Ready to Improve Your Online Presence?
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#FFFFFF]/80">
                Start with a complimentary Website &amp; Online Marketing Checkup
                to get practical, actionable feedback, or contact us to discuss a
                website project for your business.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
              <Button
                href="/products/free-website-and-online-marketing-checkup"
                variant="primary"
                size="lg"
              >
                Get Your Free Checkup
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="outline-dark" size="lg">
                Contact PEVLUNO
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
