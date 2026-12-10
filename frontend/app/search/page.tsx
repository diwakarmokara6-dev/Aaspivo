
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import ProductSearch from "../../components/ProductSearch";
import SearchFilters, {
  type SortOption,
} from "../../components/SearchFilters";
import SearchResults from "../../components/SearchResults";
import { products, categories } from "../../lib/data";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("relevance");
  const [maxPrice, setMaxPrice] = useState(5000);

  const availableCategories = categories.includes("All")
    ? categories
    : ["All", ...categories];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    const normalizedQuery = query.trim().toLowerCase();

    if (normalizedQuery) {
      result = result.filter((product) =>
        [
          product.name,
          product.category,
          product.description,
        ]
          .filter(Boolean)
          .some((value) =>
            value.toLowerCase().includes(normalizedQuery)
          )
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    result = result.filter((product) => product.price <= maxPrice);

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [query, selectedCategory, sortBy, maxPrice]);

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
            Find what you need
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">
            Search nearby products.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Explore products across your neighbourhood and discover
            more from local businesses.
          </p>

          <div className="mt-8 max-w-3xl">
            <ProductSearch
              value={query}
              onChange={setQuery}
              placeholder="Search groceries, fruits, electronics..."
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[280px_1fr]">
        <aside>
          <SearchFilters
            categories={availableCategories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
          />
        </aside>

        <div className="min-w-0">
          <SearchResults
            products={filteredProducts}
            query={query}
          />
        </div>
      </section>
    </div>
  );
}
