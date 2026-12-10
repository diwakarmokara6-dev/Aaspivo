
"use client";

import { SlidersHorizontal } from "lucide-react";

export type SortOption = "relevance" | "price-low" | "price-high" | "name";

type SearchFiltersProps = {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
};

export default function SearchFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  maxPrice,
  onMaxPriceChange,
}: SearchFiltersProps) {
  return (
    <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={19} className="text-orange-500" />

        <h3 className="font-bold text-gray-950">
          Filter products
        </h3>
      </div>

      <div className="mt-6">
        <label className="mb-3 block text-xs font-bold uppercase tracking-widest text-gray-400">
          Categories
        </label>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="product-sort"
          className="mb-3 block text-xs font-bold uppercase tracking-widest text-gray-400"
        >
          Sort by
        </label>

        <select
          id="product-sort"
          value={sortBy}
          onChange={(event) =>
            onSortChange(event.target.value as SortOption)
          }
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-orange-400"
        >
          <option value="relevance">Recommended</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <label
            htmlFor="max-price"
            className="text-xs font-bold uppercase tracking-widest text-gray-400"
          >
            Maximum price
          </label>

          <span className="text-sm font-bold text-orange-600">
            ₹{maxPrice}
          </span>
        </div>

        <input
          id="max-price"
          type="range"
          min="50"
          max="5000"
          step="50"
          value={maxPrice}
          onChange={(event) =>
            onMaxPriceChange(Number(event.target.value))
          }
          className="w-full accent-orange-500"
        />

        <div className="mt-1 flex justify-between text-xs text-gray-400">
          <span>₹50</span>
          <span>₹5,000</span>
        </div>
      </div>
    </section>
  );
}
