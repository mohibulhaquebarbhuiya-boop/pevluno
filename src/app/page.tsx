import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { PillarsSection } from "@/components/home/PillarsSection";
import { AboutContactSection } from "@/components/home/AboutContactSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <FeaturedProductsSection />
        <BenefitsSection />
        <HowItWorksSection />
        <PillarsSection />
        <AboutContactSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
