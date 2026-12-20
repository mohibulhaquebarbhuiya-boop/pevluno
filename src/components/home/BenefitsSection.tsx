import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { IconBox } from "@/components/ui/IconBox";
import { benefitItems } from "@/data/homepage";

export function BenefitsSection() {
  return (
    <Section id="why-us" surface="white">
      <Container>
        <SectionHeader
          eyebrow="Practical Trust"
          title="Why Businesses Choose PEVLUNO"
          description="Practical digital solutions, clear communication, and tools designed for real small-business needs—without unnecessary complexity."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {benefitItems.map((benefit) => (
            <Card key={benefit.id} tone="soft" interactive>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <IconBox icon={benefit.icon} variant="accent" size="md" />
                  <div>
                    <CardTitle className="text-[#0F172A]">{benefit.title}</CardTitle>
                    <CardDescription className="mt-2">{benefit.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
