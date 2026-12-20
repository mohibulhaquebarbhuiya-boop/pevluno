import type { MetadataRoute } from "next";
import { brandConfig } from "@/config/brand";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "@/data/catalog";

/**
 * Dynamic XML sitemap covering all core, category, service, and product routes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = brandConfig.siteUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/offerings`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/free-ai-marketing-workflows-hvac`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/categories`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/earnings-disclaimer`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/affiliate-disclosure`,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATALOG_CATEGORIES.map(
    (category) => ({
      url: `${baseUrl}/categories/${category.slug}`,
      changeFrequency: category.status === "Active" ? "weekly" : "monthly",
      priority: category.status === "Active" ? 0.9 : 0.7,
    })
  );

  const categoryServiceRoutes: MetadataRoute.Sitemap =
    CATALOG_CATEGORIES.flatMap((category) =>
      (category.services ?? []).map((service) => ({
        url: `${baseUrl}/categories/${category.slug}/${service.slug}`,
        changeFrequency: "weekly",
        priority: 0.8,
      }))
    );

  const productRoutes: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map(
    (product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      changeFrequency: "weekly",
      priority: 0.9,
    })
  );

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...categoryServiceRoutes,
    ...productRoutes,
  ];
}
