import type { Metadata } from "next";
import { LegalPageTemplate } from "@/components/legal/LegalPageTemplate";

const pageTitle = "PEVLUNO Affiliate Disclosure";
const lastUpdated = "December 15, 2026";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Read the PEVLUNO Affiliate Disclosure regarding qualifying affiliate links and third-party recommendations.",
  alternates: {
    canonical: "/affiliate-disclosure",
  },
  openGraph: {
    title: pageTitle,
    description:
      "Read the PEVLUNO Affiliate Disclosure regarding qualifying affiliate links and third-party recommendations.",
    url: "/affiliate-disclosure",
    type: "website",
  },
};

const paragraphs: readonly string[] = [
  "PEVLUNO may participate in affiliate marketing programs. This means we may receive a commission when you purchase certain products or services through qualifying affiliate links on our website.",
  "Affiliate relationships do not increase your purchase price unless otherwise stated.",
  "We may recommend products or services that we believe may be useful to our audience. However, PEVLUNO does not control third-party products, services, websites, pricing, policies, availability, or results.",
  "Affiliate relationships will be disclosed clearly where required by applicable law or platform rules.",
];

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageTemplate
      title={pageTitle}
      lastUpdated={lastUpdated}
      breadcrumbLabel="Affiliate Disclosure"
      paragraphs={paragraphs}
    />
  );
}
