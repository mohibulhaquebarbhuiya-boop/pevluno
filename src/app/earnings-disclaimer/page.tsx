import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/legal/LegalPageTemplate";

const pageTitle = "PEVLUNO Earnings Disclaimer";
const lastUpdated = "December 15, 2026";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Read the PEVLUNO Earnings Disclaimer regarding digital products, tools, workflows, guides, and business results.",
  alternates: {
    canonical: "/earnings-disclaimer",
  },
  openGraph: {
    title: pageTitle,
    description:
      "Read the PEVLUNO Earnings Disclaimer regarding digital products, tools, workflows, guides, and business results.",
    url: "/earnings-disclaimer",
    type: "website",
  },
};

const paragraphs: readonly string[] = [
  "PEVLUNO provides digital products, tools, workflows, guides, and services related to business, marketing, websites, and digital activities.",
  "PEVLUNO does not guarantee any specific income, revenue, profit, sales, leads, traffic, or business results from using our products, services, tools, or information.",
  "Results vary based on individual skills, experience, implementation, market conditions, business model, effort, competition, and other factors outside our control.",
  "Any examples, case studies, projections, or references to possible results are provided for informational purposes only and are not promises or guarantees of future performance.",
  "You are responsible for your own business decisions and results. Please evaluate information carefully and make decisions appropriate for your individual circumstances.",
];

export default function EarningsDisclaimerPage() {
  return (
    <LegalPageTemplate
      title={pageTitle}
      lastUpdated={lastUpdated}
      breadcrumbLabel="Earnings Disclaimer"
      paragraphs={paragraphs}
    />
  );
}
