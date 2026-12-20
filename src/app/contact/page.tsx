import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Globe, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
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
import { brandConfig } from "@/config/brand";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Contact ${brandConfig.name}`,
  description:
    "Have a question about PEVLUNO services, digital products, or your business website? Get in touch with our team by email or request a free website checkup.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact ${brandConfig.name}`,
    description:
      "Have a question about PEVLUNO services, digital products, or your business website? Get in touch with our team by email or request a free website checkup.",
    url: "/contact",
  },
};

const helpfulDetails = [
  "Your business name",
  "Your website URL (if you have one)",
  "What you'd like help with (web design quote, website checkup, or digital products)",
];

export default function ContactPage() {
  const contactEmail = siteConfig.contact.email;

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="hero" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Contact" },
              ]}
            />

            <div className="max-w-[700px]">
              <Badge variant="primary" className="mb-4">
                Contact {brandConfig.name}
              </Badge>
              <h1 className="text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.75rem]">
                Let&apos;s Talk About Your Digital Needs
              </h1>
              <p className="mt-5 text-base leading-[1.7] text-[#475569] sm:text-lg">
                Have a question about our services, products, or your website?
                Get in touch and we&apos;ll be happy to help.
              </p>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered>
          <Container>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <Card tone="white" className="lg:col-span-7">
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <IconBox icon={Mail} variant="primary" size="md" />
                    <Badge variant="accent">Direct Email</Badge>
                  </div>
                  <CardTitle className="mt-3 text-xl text-[#0F172A] sm:text-2xl">
                    Email {brandConfig.name}
                  </CardTitle>
                  <CardDescription>
                    For website design quotes, product questions, or general
                    business inquiries, email us directly at:
                  </CardDescription>
                </CardHeader>

                <div className="mt-5 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#475569]">
                    Business Email
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="mt-1.5 inline-block text-lg font-bold text-[#2563EB] transition-colors duration-150 hover:text-[#1D4ED8] hover:underline sm:text-xl"
                  >
                    {contactEmail}
                  </a>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <p className="text-sm font-semibold text-[#0F172A]">
                    Please include your business name, website URL, and what
                    you&apos;d like help with.
                  </p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {helpfulDetails.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#475569]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <CardFooter className="flex flex-wrap gap-3">
                  <Button
                    href={`mailto:${contactEmail}`}
                    variant="primary"
                    size="lg"
                  >
                    Email {contactEmail}
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                </CardFooter>
              </Card>

              <div className="flex flex-col gap-6 lg:col-span-5">
                <Card tone="white">
                  <CardHeader>
                    <Badge variant="accent" className="w-fit">
                      Free Service
                    </Badge>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      Want a Free Website &amp; Marketing Review?
                    </CardTitle>
                    <CardDescription>
                      Submit your email address and website URL using our
                      short checkup request form to receive practical website
                      and online visibility feedback.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-5">
                    <Button
                      href="/products/free-website-and-online-marketing-checkup"
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto"
                    >
                      Get Your Free Checkup
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </CardFooter>
                </Card>

                <Card tone="white">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <IconBox icon={Globe} variant="accent" size="sm" />
                      <Badge variant="primary">Web Design</Badge>
                    </div>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      Looking for Website Design?
                    </CardTitle>
                    <CardDescription>
                      Review our Website Creation, Redesign, Landing Page, and
                      Maintenance capabilities before requesting a quote.
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-5">
                    <Button
                      href="/categories/website-web-design"
                      variant="outline"
                      size="md"
                    >
                      Explore Web Design
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
