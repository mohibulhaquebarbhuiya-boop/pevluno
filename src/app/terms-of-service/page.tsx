import type { Metadata } from "next";
import {
  LegalPageTemplate,
  type LegalSection,
} from "@/components/legal/LegalPageTemplate";

const pageTitle = "PEVLUNO Terms of Service";
const lastUpdated = "December 15, 2026";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Review the terms and conditions governing the use of the PEVLUNO website, digital products, payments, and services.",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: pageTitle,
    description:
      "Review the terms and conditions governing the use of the PEVLUNO website, digital products, payments, and services.",
    url: "/terms-of-service",
    type: "website",
  },
};

const sections: readonly LegalSection[] = [
  {
    heading: "1. Use of Website",
    body: "By using the PEVLUNO website, you agree to use it lawfully and responsibly and not to misuse, disrupt, or attempt to gain unauthorized access to the website or its services.",
  },
  {
    heading: "2. Digital Products",
    body: "PEVLUNO may offer digital products, guides, workflows, templates, software, and other digital resources. Digital products are provided for informational and practical business purposes.",
  },
  {
    heading: "3. Payments",
    body: "Payments for paid products are processed through the payment provider shown at checkout. By purchasing, you agree to provide accurate information and authorize the applicable payment transaction.",
  },
  {
    heading: "4. Refunds",
    body: "Refund eligibility, where applicable, will be determined according to the refund terms stated on the relevant product or purchase page.",
  },
  {
    heading: "5. Intellectual Property",
    body: "PEVLUNO website content, branding, digital products, documents, graphics, and other materials are protected by applicable intellectual property laws. You may not reproduce, resell, redistribute, or commercially exploit PEVLUNO materials without permission unless expressly allowed.",
  },
  {
    heading: "6. Third-Party Services and Links",
    body: "PEVLUNO may link to or use third-party services. We are not responsible for third-party websites, services, products, pricing, availability, policies, or practices.",
  },
  {
    heading: "7. Results and No Guarantees",
    body: "PEVLUNO does not guarantee specific business, marketing, traffic, lead, sales, revenue, or income results from using our products or services.",
  },
  {
    heading: "8. Limitation of Liability",
    body: "To the extent permitted by applicable law, PEVLUNO is not responsible for indirect, incidental, or consequential losses arising from the use of our website, products, services, or third-party services.",
  },
  {
    heading: "9. Changes",
    body: "We may update these Terms of Service from time to time. Updated terms will be posted on this page.",
  },
  {
    heading: "10. Contact",
    body: "For questions regarding these Terms of Service, please contact PEVLUNO through the contact information available on our website.",
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPageTemplate
      title={pageTitle}
      lastUpdated={lastUpdated}
      breadcrumbLabel="Terms of Service"
      sections={sections}
    />
  );
}
