import { Check, ArrowRight } from "lucide-react";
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
import { offeringPillars } from "@/data/homepage";

export function PillarsSection() {
  return (
    <Section id="offerings" surface="soft" bordered>
      <Container>
        <SectionHeader
          eyebrow="What We Offer"
          title="Three Core Pillars Built Under One System"
          description="Use ready-made digital products, adopt focused software tools, or engage practical implementation services—each structured with the same operational clarity."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offeringPillars.map((pillar) => (
            <Card key={pillar.id} tone="white" interactive className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <IconBox icon={pillar.icon} variant={pillar.accentTone} size="md" />
                  <Badge variant="neutral">{pillar.tag}</Badge>
                </div>
                <CardTitle className="mt-3 text-[#0F172A]">{pillar.title}</CardTitle>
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
                      ? "/products"
                      : pillar.id === "digital-services"
                        ? "/offerings#digital-services"
                        : "/offerings#software-saas"
                  }
                  variant="ghost"
                  size="sm"
                  className="-ml-2"
                >
                  {pillar.id === "digital-products"
                    ? "View digital products"
                    : pillar.id === "digital-services"
                      ? "Explore digital services"
                      : "Explore software roadmap"}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
