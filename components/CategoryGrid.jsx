"use client";

import CategoryCard from "@/components/CategoryCard";

export default function CategoryGrid({ categories }) {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Catalogue</span>
          <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            Product Categories
          </h2>
          <p className="mt-3 text-muted">
            Medical, healthcare, hygiene, and disposable products for
            professional buyers.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
