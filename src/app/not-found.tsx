import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="soft" spacing="hero" className="border-b border-[#E2E8F0]">
          <Container size="narrow">
            <div className="rounded-[var(--radius-xl)] border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center shadow-[var(--shadow-sm)] sm:p-12">
              <Badge variant="neutral">Page Not Found</Badge>
              <h1 className="mt-4 text-[2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[2.5rem]">
                We Could Not Find That Page
              </h1>
              <p className="mx-auto mt-4 max-w-[520px] text-base leading-[1.65] text-[#475569]">
                The link you followed may have moved or is not part of the active
                catalog yet. Use the links below to explore active offerings and
                categories.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/" variant="primary" size="lg">
                  Return Home
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
                <Button href="/products" variant="outline" size="lg">
                  Browse Products
                </Button>
                <Button href="/categories" variant="outline" size="lg">
                  Browse Categories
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
