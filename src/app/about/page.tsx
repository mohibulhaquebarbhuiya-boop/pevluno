import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { brandConfig } from "@/config/brand";

export const metadata: Metadata = {
  title: `About ${brandConfig.name}`,
  description:
    "PEVLUNO is a digital solutions platform focused on helping small businesses improve their websites, online presence, marketing systems, and day-to-day digital operations.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${brandConfig.name}`,
    description:
      "PEVLUNO is a digital solutions platform focused on helping small businesses improve their websites, online presence, marketing systems, and day-to-day digital operations.",
    url: "/about",
  },
};

const aboutPillars = [
  {
    title: "Who PEVLUNO Serves",
    description:
      "Small-business owners, local service operators, and compact teams that want clearer websites, dependable digital tools, and practical marketing steps without agency complexity.",
    icon: Globe,
    variant: "primary" as const,
  },
  {
    title: "Problems We Help Solve",
    description:
      "Outdated or confusing websites, weak mobile usability, unclear customer inquiry paths, and inconsistent local marketing and lead follow-up routines.",
    icon: Compass,
    variant: "accent" as const,
  },
  {
    title: "Our Practical Approach",
    description:
      "Start with a clear review of what exists today, focus on straightforward fixes that visitors actually notice, and pair custom web work with reusable workflow resources.",
    icon: CheckCircle2,
    variant: "navy" as const,
  },
];

const activeServiceAreas = [
  {
    title: "Free Website & Online Marketing Checkup",
    description:
      "A complimentary, no-obligation review of your current website, mobile usability, local visibility, and conversion opportunities—delivered by email.",
    href: "/products/free-website-and-online-marketing-checkup",
    cta: "Get Your Free Checkup",
    icon: Compass,
  },
  {
    title: "Website & Web Design Services",
    description:
      "Business website creation, redesigns, landing pages, ongoing maintenance, and conversion-focused usability improvements built for small businesses.",
    href: "/categories/website-web-design",
    cta: "Explore Web Design",
    icon: Wrench,
  },
  {
    title: "AI Marketing Workflows & Digital Resources",
    description:
      "Ready-to-use plain-English workflow packs—including active HVAC starter and full workflow packs—with additional templates and software tools in development.",
    href: "/products",
    cta: "Explore Products",
    icon: Layers,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="white" spacing="hero" className="border-b border-[#E2E8F0]">
          <Container>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "About" },
              ]}
            />

            <div className="max-w-[760px]">
              <Badge variant="primary" className="mb-4">
                About {brandConfig.name}
              </Badge>
              <h1 className="text-[2rem] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#0F172A] sm:text-[2.75rem]">
                Practical Digital Solutions for Small Businesses
              </h1>
              <p className="mt-5 text-base leading-[1.7] text-[#475569] sm:text-lg">
                PEVLUNO is a digital solutions platform focused on helping small
                businesses improve their websites, online presence, marketing
                systems, and day-to-day digital operations.
              </p>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered>
          <Container>
            <SectionHeader
              eyebrow="How PEVLUNO Helps"
              title="Built Around Clear Execution, Not Complexity"
              description="Everything on the platform is structured so business owners can see what is available today, understand how it works, and take a practical next step."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {aboutPillars.map((item) => (
                <Card key={item.title} tone="white">
                  <CardHeader>
                    <IconBox icon={item.icon} variant={item.variant} size="md" />
                    <CardTitle className="mt-3 text-[#0F172A]">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </Container>
        </Section>

        <Section surface="white">
          <Container>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <SectionHeader
                  eyebrow="About the Business"
                  title="Focused Today, Expanding Deliberately"
                  description="PEVLUNO was created to bring hands-on website help and straightforward digital workflow resources together in one organized place."
                />
                <div className="mt-6 rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <h3 className="text-base font-bold text-[#0F172A]">
                    What You Can Expect From Us
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    We keep communication direct and honest. Active services—such
                    as our complimentary Website &amp; Online Marketing Checkup,
                    Website &amp; Web Design work, and HVAC AI workflow packs—are
                    clearly separated from upcoming software and niche expansions
                    currently in development.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:col-span-7">
                {activeServiceAreas.map((area) => (
                  <Card key={area.title} tone="white" interactive>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <IconBox icon={area.icon} variant="accent" size="md" />
                        <div>
                          <h3 className="text-lg font-bold text-[#0F172A]">
                            {area.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                            {area.description}
                          </p>
                        </div>
                      </div>
                      <Button
                        href={area.href}
                        variant="outline"
                        size="sm"
                        className="shrink-0 self-start"
                      >
                        {area.cta}
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        <Section surface="soft" bordered spacing="compact">
          <Container>
            <div className="rounded-[var(--radius-xl)] border border-[#0B1220] bg-[#0B1220] px-6 py-10 text-[#FFFFFF] shadow-[var(--shadow-lg)] sm:px-10 sm:py-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-[620px]">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#14B8A6]">
                    Get in Touch
                  </p>
                  <h2 className="mt-2.5 text-2xl font-bold leading-snug text-[#FFFFFF] sm:text-3xl">
                    Have a question or need help with your website or online marketing?
                  </h2>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:shrink-0">
                  <Button href="/contact" variant="primary" size="lg">
                    Contact PEVLUNO
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Button>
                  <Button
                    href="/products/free-website-and-online-marketing-checkup"
                    variant="outline-dark"
                    size="lg"
                  >
                    Get Your Free Checkup
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
