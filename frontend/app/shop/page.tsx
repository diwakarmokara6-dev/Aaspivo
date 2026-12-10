
"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, Store } from "lucide-react";
import ShopCard from "@/components/ShopCard";
import { shops } from "@/lib/data";

export default function ShopsPage() {
  const [search, setSearch] = useState("");

  const filteredShops = useMemo(() => {
    const term = search.toLowerCase().trim();

    if (!term) return shops;

    return shops.filter(
      (shop) =>
        shop.name.toLowerCase().includes(term) ||
        shop.category.toLowerCase().includes(term) ||
        shop.description.toLowerCase().includes(term)
    );
  }, [search]);

  return (
    <div className="page-shell">
      <section className="reveal">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
          Discover local businesses
        </p>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-gray-950 md:text-5xl">
              Shops around you<span className="text-orange-500">.</span>
            </h1>
            <p className="mt-4 max-w-xl leading-7 text-gray-500">
              Explore neighbourhood stores and discover products available
              from local businesses.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Store size={18} className="text-orange-500" />
            {shops.length} sample shops
          </div>
        </div>
      </section>

      <div className="mt-10 flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm focus-within:border-orange-400">
        <Search size={20} className="shrink-0 text-gray-400" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search shops or categories..."
          className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />
      </div>

      <section className="mt-10">
        {filteredShops.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 py-16 text-center">
            <Search className="mx-auto text-gray-400" size={32} />
            <h2 className="mt-4 text-xl font-bold text-gray-900">
              No shops found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Try searching with another shop name or category.
            </p>
          </div>
        )}
      </section>

      <div className="mt-10 flex items-start gap-3 rounded-2xl bg-orange-50 p-5 text-sm leading-6 text-orange-900">
        <MapPin className="mt-0.5 shrink-0" size={19} />
        <p>
          Shop distances shown here are demonstration values. Live nearby-shop
          discovery will require customer location permission and backend
          integration.
        </p>
      </div>
    </div>
  );
}
