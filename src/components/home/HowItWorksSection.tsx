import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { processSteps } from "@/data/homepage";

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" surface="soft" bordered>
      <Container>
        <SectionHeader
          eyebrow="How It Works"
          title="A Clear Three-Step Path to Implementation"
          description="Whether you start with a digital template, a SaaS tool, or a configured service workflow, the adoption process stays consistent."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {processSteps.map((step) => (
            <Card key={step.stepNumber} tone="white" className="relative">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] bg-[#0B1220] text-sm font-bold text-[#FFFFFF]">
                    {step.stepNumber}
                  </span>
                  <span className="h-px flex-1 ml-4 bg-[#E2E8F0]" aria-hidden="true" />
                </div>
                <CardTitle className="mt-4 text-[#0F172A]">{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
