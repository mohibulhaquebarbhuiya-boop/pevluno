import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { CategoryCard } from "@/components/catalog/CategoryCard";
import { CATALOG_CATEGORIES, getProductsByCategory } from "@/data/catalog";

export function CategoriesSection() {
  const serviceCategories = CATALOG_CATEGORIES.filter(
    (category) => category.categoryGroup === "service"
  );
  const industryCategories = CATALOG_CATEGORIES.filter(
    (category) => category.categoryGroup === "industry"
  );

  return (
    <Section id="categories" surface="soft" bordered>
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Browse Categories"
            title="Service Categories & Industry Niches"
            description="Digital Products, Website & Web Design, and Digital Marketing tracks remain distinct top-level categories—kept completely separate from Industry Niches such as HVAC."
          />
          <Button
            href="/categories"
            variant="outline"
            size="md"
            className="self-start md:self-auto"
          >
            View All Categories
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-12 space-y-12">
          <div id="service-categories">
            <h3 className="mb-5 text-base font-bold uppercase tracking-[0.06em] text-[#475569]">
              Business &amp; Service Categories
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  productCount={getProductsByCategory(category.slug).length}
                />
              ))}
            </div>
          </div>

          <div id="industry-categories">
            <h3 className="mb-5 text-base font-bold uppercase tracking-[0.06em] text-[#475569]">
              Industry Categories
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {industryCategories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  productCount={getProductsByCategory(category.slug).length}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
