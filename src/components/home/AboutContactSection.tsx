import { ArrowRight, Compass, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/**
 * Compact lower-homepage trust section connecting visitors to PEVLUNO's
 * About and Contact pages.
 */
export function AboutContactSection() {
  return (
    <Section id="about-contact" surface="soft" bordered spacing="compact">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card tone="white" className="flex flex-col justify-between lg:col-span-7">
            <CardHeader>
              <div className="flex items-center gap-3">
                <IconBox icon={Compass} variant="primary" size="md" />
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#2563EB]">
                  Who We Are
                </p>
              </div>
              <CardTitle className="mt-4 text-xl text-[#0F172A] sm:text-2xl">
                About PEVLUNO
              </CardTitle>
              <CardDescription className="mt-2 text-base">
                PEVLUNO is a digital solutions platform focused on helping small
                businesses improve their websites, online presence, marketing
                systems, and digital operations.
              </CardDescription>
            </CardHeader>

            <CardFooter className="mt-6">
              <Button href="/about" variant="outline" size="md">
                Learn About PEVLUNO
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>

          <Card tone="white" className="flex flex-col justify-between lg:col-span-5">
            <CardHeader>
              <div className="flex items-center gap-3">
                <IconBox icon={Mail} variant="accent" size="md" />
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#14B8A6]">
                  Direct Support
                </p>
              </div>
              <CardTitle className="mt-4 text-lg text-[#0F172A] sm:text-xl">
                Have a question or need help with your website or online
                marketing?
              </CardTitle>
              <CardDescription className="mt-2">
                Reach us at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-[#2563EB] transition-colors duration-150 hover:text-[#1D4ED8] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>{" "}
                or send your business name and website URL via our contact page.
              </CardDescription>
            </CardHeader>

            <CardFooter className="mt-6">
              <Button href="/contact" variant="primary" size="md">
                Contact PEVLUNO
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
