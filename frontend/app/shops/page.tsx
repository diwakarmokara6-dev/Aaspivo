
"use client";

import { useMemo, useState } from "react";
import { Search, Store, MapPin } from "lucide-react";

import ShopCard from "../../components/ShopCard";
import { shops } from "../../lib/data";

export default function ShopsPage() {
  const [search, setSearch] = useState("");

  const filteredShops = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return shops;

    return shops.filter((shop) => {
      return (
        shop.name.toLowerCase().includes(query) ||
        shop.category.toLowerCase().includes(query) ||
        shop.description.toLowerCase().includes(query)
      );
    });
  }, [search]);

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <section className="bg-gradient-to-br from-orange-50 via-white to-orange-100">
        <div className="section-wrap py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Explore your neighbourhood
            </p>

            <h1 className="mt-4 text-4xl font-black tracking-tight text-gray-950 sm:text-5xl">
              Discover nearby shops.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Find local stores, explore what they offer and support
              businesses in your neighbourhood.
            </p>

            <div className="mt-8 flex max-w-xl items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-4 shadow-sm focus-within:border-orange-400">
              <Search size={20} className="shrink-0 text-gray-400" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search shops or categories..."
                className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap py-14 sm:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-orange-600">
              <MapPin size={16} />
              Local discoveries
            </p>

            <h2 className="mt-2 text-2xl font-black text-gray-950 sm:text-3xl">
              Nearby Shops
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore stores around your neighbourhood.
            </p>
          </div>

          <p className="text-sm font-medium text-gray-500">
            {filteredShops.length} shops found
          </p>
        </div>

        {filteredShops.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
              <Store size={28} className="text-orange-500" />
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              No shops found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try searching with another shop name or category.
            </p>

            <button
              onClick={() => setSearch("")}
              className="mt-6 rounded-full bg-gray-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
            >
              Clear search
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
