import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { brandConfig } from "@/config/brand";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: brandConfig.defaultTitle,
    template: brandConfig.titleTemplate,
  },
  description: brandConfig.description,
  openGraph: {
    type: "website",
    locale: brandConfig.locale,
    siteName: brandConfig.name,
    title: brandConfig.defaultTitle,
    description: brandConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: brandConfig.defaultTitle,
    description: brandConfig.description,
  },
  verification: {
    other: {
      "p:domain_verify": "f0003cc24a2e391c9a55140a60bea897",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#0F172A] font-sans">
        {children}
      </body>
    </html>
  );
}
