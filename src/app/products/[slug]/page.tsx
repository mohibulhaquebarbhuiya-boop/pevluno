import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductDetailTemplate } from "@/components/catalog/ProductDetailTemplate";
import { brandConfig } from "@/config/brand";
import {
  CATALOG_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  const title =
    product.priceType === "One-Time"
      ? `${product.name} (${product.priceLabel})`
      : product.name;

  return {
    title,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
    },
    ...(product.slug === "free-website-and-online-marketing-checkup"
      ? {
          twitter: {
            card: "summary_large_image" as const,
            title: brandConfig.defaultTitle,
            description:
              "Get a free website and online marketing checkup from PEVLUNO. We'll review your website and email you a short list of practical improvements.",
          },
        }
      : {}),
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id, product.categorySlug);
  const isCheckup =
    product.slug === "free-website-and-online-marketing-checkup";

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF]">
      <Header />
      <main id="main-content" className="flex-1">
        <ProductDetailTemplate
          product={product}
          relatedProducts={relatedProducts}
        />
      </main>
      <Footer
        copyrightText={isCheckup ? "©2026 PEVLUNO" : undefined}
        excludeLegalHrefs={
          isCheckup
            ? ["/earnings-disclaimer", "/affiliate-disclosure"]
            : undefined
        }
      />
    </div>
  );
}
