import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PaidDeliveryVerification } from "@/components/catalog/PaidDeliveryVerification";

export const metadata: Metadata = {
  title: "Verify Purchase & Download — 15 AI Marketing Workflows for HVAC Companies",
  description:
    "Verify your completed PayPal payment to download 15 AI Marketing Workflows for HVAC Companies.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PaidHvacWorkflowsDeliveryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <Section surface="soft" spacing="hero">
          <Container size="narrow">
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Products", href: "/products" },
                {
                  label: "15 AI Marketing Workflows for HVAC Companies",
                  href: "/products/15-ai-marketing-workflows-for-hvac-companies",
                },
                { label: "Purchase Verification" },
              ]}
            />

            <SectionHeader
              eyebrow="Post-Payment Delivery"
              title="Verify PayPal Payment & Download Your PDF"
              description="After completing your $9 payment on PayPal, verify your transaction below to download 15 AI Marketing Workflows for HVAC Companies."
            />

            <div className="mt-8">
              <Suspense
                fallback={
                  <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-sm text-[#475569]">
                    Loading verification status...
                  </div>
                }
              >
                <PaidDeliveryVerification />
              </Suspense>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
