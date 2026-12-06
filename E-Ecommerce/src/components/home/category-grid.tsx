import { Container } from "@/components/layout/container";
import { loadCategories } from "@/lib/catalog";
import type { Category } from "@/types/catalog";
import { CatalogImage } from "./catalog-image";
import { RetryButton } from "./retry-button";
import { SectionHeading } from "./section-heading";

export async function CategoryGrid() {
  const { items, error } = await loadCategories();

  return (
    <section id="categories" className="scroll-mt-32 py-8 sm:py-10">
      <Container>
        <SectionHeading emphasis="Category">Shop by</SectionHeading>
        <CategoryList categories={items} error={error} />
      </Container>
    </section>
  );
}

function CategoryList({
  categories,
  error,
}: {
  categories: Category[];
  error: string | null;
}) {
  if (error) {
    return (
      <div className="rounded-lg border border-line bg-zinc-50 px-4 py-8 text-center">
        <p className="text-sm text-navy">{error}</p>
        <div className="mt-4 flex justify-center">
          <RetryButton />
        </div>
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <p className="rounded-lg border border-line px-4 py-8 text-center text-sm text-copy">
        No categories are available right now.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {categories.map((category) => (
        <li key={category._id} className="min-w-0">
          <article className="flex h-full flex-col items-center gap-2 rounded-lg border border-line bg-white px-2 py-4 text-center">
            <span className="relative size-16 overflow-hidden rounded-full border border-line bg-zinc-50">
              <CatalogImage
                src={category.image}
                alt=""
                sizes="64px"
                className="object-cover"
              />
            </span>
            <h3 className="line-clamp-2 text-xs font-medium text-navy sm:text-sm">
              {category.name}
            </h3>
          </article>
        </li>
      ))}
    </ul>
  );
}
