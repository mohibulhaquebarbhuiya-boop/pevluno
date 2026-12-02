"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Wrench } from "lucide-react";
import {
  CATALOG_CATEGORIES,
  CATALOG_PILLARS,
  CATALOG_PRODUCTS,
  UPCOMING_PILLAR_PREVIEWS,
  type CategorySlug,
  type PlatformPillarId,
} from "@/data/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { IconBox } from "@/components/ui/IconBox";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type PillarFilter = "all" | PlatformPillarId;
type CategoryFilter = "all" | CategorySlug;

/**
 * Interactive multi-niche catalog explorer supporting filtering across
 * Digital Products, Software & SaaS, Digital Services, and categories.
 */
export function CatalogExplorer() {
  const [selectedPillar, setSelectedPillar] = useState<PillarFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");

  const filteredProducts = CATALOG_PRODUCTS.filter((product) => {
    const matchesPillar =
      selectedPillar === "all" || product.pillar === selectedPillar;
    const matchesCategory =
      selectedCategory === "all" || product.categorySlug === selectedCategory;
    return matchesPillar && matchesCategory;
  });

  const websiteCategory = CATALOG_CATEGORIES.find(
    (cat) => cat.slug === "website-web-design"
  );
  const filteredCategoryServices =
    websiteCategory?.services &&
    (selectedPillar === "all" || selectedPillar === "digital-services") &&
    (selectedCategory === "all" || selectedCategory === "website-web-design")
      ? websiteCategory.services
      : [];

  const filteredUpcoming = UPCOMING_PILLAR_PREVIEWS.filter((item) => {
    const matchesPillar =
      selectedPillar === "all" || item.pillar === selectedPillar;
    const matchesCategory = selectedCategory === "all";
    return matchesPillar && matchesCategory;
  });

  const activeCategoryObj =
    selectedCategory !== "all"
      ? CATALOG_CATEGORIES.find((cat) => cat.slug === selectedCategory)
      : undefined;

  const serviceCategories = CATALOG_CATEGORIES.filter(
    (cat) => cat.categoryGroup === "service"
  );
  const industryCategories = CATALOG_CATEGORIES.filter(
    (cat) => cat.categoryGroup === "industry"
  );

  return (
    <div className="space-y-10">
      {/* Filter Controls */}
      <div className="rounded-[var(--radius-lg)] border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#475569]">
              Filter by Pillar
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by pillar">
              <button
                type="button"
                onClick={() => setSelectedPillar("all")}
                className={cn(
                  "h-9 rounded-[var(--radius-md)] border px-3.5 text-sm font-semibold transition-colors duration-150",
                  selectedPillar === "all"
                    ? "border-[#0B1220] bg-[#0B1220] text-[#FFFFFF]"
                    : "border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A]"
                )}
              >
                All Offerings
              </button>
              {CATALOG_PILLARS.map((pillar) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedPillar(pillar.id)}
                  className={cn(
                    "h-9 rounded-[var(--radius-md)] border px-3.5 text-sm font-semibold transition-colors duration-150",
                    selectedPillar === pillar.id
                      ? "border-[#2563EB] bg-[#2563EB] text-[#FFFFFF]"
                      : "border-[#E2E8F0] bg-[#FFFFFF] text-[#475569] hover:text-[#0F172A]"
                  )}
                >
                  {pillar.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-[240px]">
            <label
              htmlFor="catalog-category-filter"
              className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-[#475569]"
            >
              Filter by Category
            </label>
            <select
              id="catalog-category-filter"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value as CategoryFilter)
              }
              className="h-10 w-full rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#FFFFFF] px-3 text-sm font-medium text-[#0F172A] shadow-[var(--shadow-xs)] focus:border-[#2563EB] focus:outline-none"
            >
              <option value="all">
                All Categories ({CATALOG_CATEGORIES.length} Categories)
              </option>
              <optgroup label="Business & Service Categories">
                {serviceCategories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name} ({category.status})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Industry Categories">
                {industryCategories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name} ({category.status})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>
      </div>

      {/* Active Product Matches */}
      {filteredProducts.length > 0 ? (
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Available Catalog Resources ({filteredProducts.length})
            </h2>
            <Button
              href={selectedCategory === "hvac" ? "/categories/hvac" : "/categories"}
              variant="ghost"
              size="sm"
            >
              {selectedCategory === "hvac"
                ? "View HVAC Category Hub"
                : "Browse All Categories"}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ) : null}

      {/* Active Website & Web Design Service Offerings */}
      {filteredCategoryServices.length > 0 && websiteCategory ? (
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Website &amp; Web Design Services ({filteredCategoryServices.length})
            </h2>
            <Button
              href={`/categories/${websiteCategory.slug}`}
              variant="ghost"
              size="sm"
            >
              View Website &amp; Web Design Category
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategoryServices.map((service) => {
              const serviceHref = `/categories/${websiteCategory.slug}/${service.slug}`;
              return (
                <Card key={service.id} tone="white" interactive className="flex flex-col">
                  <CardHeader>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="primary">{service.pillarLabel}</Badge>
                      <Badge variant="accent">Service Offering</Badge>
                    </div>
                    <div className="mt-3 rounded-[var(--radius-md)] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                      <div className="flex items-center gap-3">
                        <IconBox icon={Wrench} variant="neutral" size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#475569]">
                            {websiteCategory.name}
                          </p>
                          <p className="text-sm font-semibold text-[#0F172A]">
                            Active Service Category
                          </p>
                        </div>
                      </div>
                    </div>
                    <CardTitle className="mt-3 text-[#0F172A]">
                      <Link
                        href={serviceHref}
                        className="transition-colors duration-150 hover:text-[#2563EB]"
                      >
                        {service.name}
                      </Link>
                    </CardTitle>
                    <CardDescription>{service.summary}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/categories/${websiteCategory.slug}`}
                      className="text-xs font-semibold text-[#475569] transition-colors duration-150 hover:text-[#0F172A]"
                    >
                      {websiteCategory.name}
                    </Link>
                    <Button href={serviceHref} variant="primary" size="sm">
                      View Service
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Upcoming Software / Services Roadmap */}
      {filteredUpcoming.length > 0 ? (
        <div>
          <h2 className="mb-6 text-xl font-bold text-[#0F172A]">
            Upcoming Platform Pillars
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredUpcoming.map((item) => (
              <Card key={item.id} tone="soft" className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary">{item.pillarLabel}</Badge>
                    <Badge variant="neutral">{item.status}</Badge>
                  </div>
                  <CardTitle className="mt-3 text-[#0F172A]">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>

                <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-[#475569]">
                  {item.plannedScope.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <CardFooter className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#475569]">
                    Scheduled for future catalog expansion
                  </span>
                  <Button href="/categories" variant="outline" size="sm">
                    Browse Categories
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      ) : null}

      {filteredProducts.length === 0 &&
      filteredCategoryServices.length === 0 &&
      filteredUpcoming.length === 0 ? (
        <Card tone="soft" className="text-center">
          <div className="mx-auto max-w-[540px] py-4">
            <Badge variant="neutral">
              {activeCategoryObj ? activeCategoryObj.status : "Coming Soon"}
            </Badge>
            <h2 className="mt-3 text-xl font-bold text-[#0F172A]">
              {activeCategoryObj
                ? `${activeCategoryObj.name} Resources Are Coming Soon`
                : "No Active Products Match This Filter Yet"}
            </h2>
            <p className="mt-2 text-[0.9375rem] leading-[1.6] text-[#475569]">
              {activeCategoryObj
                ? activeCategoryObj.overview
                : "Try resetting the filters to view currently available catalog resources."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                type="button"
                variant="primary"
                size="md"
                onClick={() => {
                  setSelectedPillar("all");
                  setSelectedCategory("all");
                }}
              >
                Reset Catalog Filters
              </Button>
              {activeCategoryObj ? (
                <Button
                  href={`/categories/${activeCategoryObj.slug}`}
                  variant="outline"
                  size="md"
                >
                  View {activeCategoryObj.name} Roadmap
                </Button>
              ) : null}
            </div>
          </div>
        </Card>
      ) : null}
    </div>
  );
}
