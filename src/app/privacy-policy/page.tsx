import type { Metadata } from "next";
import {
  LegalPageTemplate,
  type LegalSection,
} from "@/components/legal/LegalPageTemplate";

const pageTitle = "PEVLUNO Privacy Policy";
const lastUpdated = "December 15, 2026";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Read how PEVLUNO collects, uses, protects, and handles information across our website, digital products, and services.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: pageTitle,
    description:
      "Read how PEVLUNO collects, uses, protects, and handles information across our website, digital products, and services.",
    url: "/privacy-policy",
    type: "website",
  },
};

const sections: readonly LegalSection[] = [
  {
    heading: "1. Information We Collect",
    body: "We may collect information you provide through our website, forms, purchases, and enquiries, including your name, email address, website URL, and other information you voluntarily submit. We may also collect basic technical and usage information such as browser type, device information, IP address, and pages visited.",
  },
  {
    heading: "2. How We Use Information",
    body: "We may use information to provide requested resources and services, respond to enquiries and website checkup requests, deliver digital products, process purchases, communicate with customers, improve website performance and security, prevent fraud or misuse, and meet legal obligations.",
  },
  {
    heading: "3. Third-Party Services",
    body: "We may use third-party services such as Google Forms, Google Sheets, PayPal, hosting providers, email services, analytics tools, security services, and other service providers. Payment information is processed by the applicable payment provider and is not stored directly by PEVLUNO unless stated otherwise.",
  },
  {
    heading: "4. International Users",
    body: "PEVLUNO may serve customers and visitors worldwide. Your information may be processed in India or other countries where our service providers operate. We handle information in accordance with applicable privacy requirements.",
  },
  {
    heading: "5. Privacy Rights",
    body: "Depending on your location and applicable law, you may have rights to request access, correction, deletion, restriction, or objection regarding your personal information. You may contact PEVLUNO through our website regarding privacy requests.",
  },
  {
    heading: "6. Data Security and Retention",
    body: "We use reasonable measures to protect information and retain it only as necessary for legitimate business, legal, security, and operational purposes. No online system can be guaranteed to be completely secure.",
  },
  {
    heading: "7. Cookies and Analytics",
    body: "Our website may use cookies or similar technologies for functionality, analytics, security, and performance. You can control certain cookies through your browser settings.",
  },
  {
    heading: "8. Third-Party Links and Affiliate Links",
    body: "Our website may contain links to third-party websites, including affiliate links. We are not responsible for the privacy practices, content, or policies of third-party websites. Please review their privacy policies before providing information.",
  },
  {
    heading: "9. Children's Privacy",
    body: "Our website and services are not directed toward children. We do not knowingly collect personal information from children where prohibited by applicable law.",
  },
  {
    heading: "10. Changes",
    body: "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated date.",
  },
  {
    heading: "11. Contact",
    body: "For privacy-related questions, please contact PEVLUNO through the contact information available on our website.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageTemplate
      title={pageTitle}
      lastUpdated={lastUpdated}
      breadcrumbLabel="Privacy Policy"
      sections={sections}
    />
  );
}
