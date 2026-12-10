
"use client";

import ProductCard from "./ProductCard";
import type { Product } from "@/lib/data";
import { SearchX } from "lucide-react";

type SearchResultsProps = {
  products: Product[];
  query: string;
};

export default function SearchResults({
  products,
  query,
}: SearchResultsProps) {
  return (
    <section className="py-8">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
          Product discovery
        </p>

        <h2 className="mt-2 text-2xl font-black text-gray-950">
          {query ? `Results for "${query}"` : "Explore products"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {products.length} product{products.length === 1 ? "" : "s"} found
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-gray-100 bg-white px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <SearchX size={28} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-gray-950">
            No products found
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Try another product name or category.
          </p>
        </div>
      )}
    </section>
  );
}
