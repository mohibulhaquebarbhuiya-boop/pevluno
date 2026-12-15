import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageTemplateProps {
  title: string;
  lastUpdated: string;
  breadcrumbLabel: string;
  sections?: readonly LegalSection[];
  paragraphs?: readonly string[];
}

/** Shared compact layout for PEVLUNO legal and disclosure pages. */
export function LegalPageTemplate({
  title,
  lastUpdated,
  breadcrumbLabel,
  sections,
  paragraphs,
}: LegalPageTemplateProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Section surface="soft" spacing="compact" bordered>
          <Container size="narrow">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: breadcrumbLabel },
              ]}
            />
            <div className="mt-5">
              <Badge variant="neutral">Last Updated: {lastUpdated}</Badge>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                {title}
              </h1>
            </div>
          </Container>
        </Section>

        <Section surface="white" spacing="compact">
          <Container size="narrow">
            <Card tone="white" padding="default">
              {sections && sections.length > 0 ? (
                <div className="space-y-6">
                  {sections.map((section) => (
                    <section key={section.heading} className="space-y-2">
                      <h2 className="text-base font-semibold text-[#0F172A] sm:text-lg">
                        {section.heading}
                      </h2>
                      <p className="text-sm leading-7 text-[#475569] sm:text-base">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>
              ) : null}

              {paragraphs && paragraphs.length > 0 ? (
                <div className="space-y-4">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-7 text-[#475569] sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : null}
            </Card>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
