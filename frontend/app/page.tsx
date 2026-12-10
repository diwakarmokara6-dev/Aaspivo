
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import ProductCard from "@/components/ProductCard";
import ShopCard from "@/components/ShopCard";
import { products, shops, categories } from "../lib/data";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = `${product.name} ${product.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const filteredShops = shops.filter((shop) =>
    `${shop.name} ${shop.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="bg-[#f7f7f5] text-neutral-900">

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">

        <div className="animate-in">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-700">
            <Sparkles size={14} />
            YOUR NEIGHBOURHOOD MARKETPLACE
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.07em] md:text-7xl">
            Everything you need.
            <span className="block text-orange-600">
              Closer than ever.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-neutral-500 md:text-lg">
            Discover nearby shops, explore local products and
            enjoy a simpler way to shop from your neighbourhood.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/shops"
              className="rounded-full bg-neutral-900 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-orange-600"
            >
              Explore nearby shops
              <ArrowRight className="ml-2 inline" size={17} />
            </Link>

            <Link
              href="#products"
              className="rounded-full border border-neutral-300 px-7 py-4 text-sm font-semibold transition hover:border-orange-500 hover:text-orange-600"
            >
              Explore products
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            <div>
              <p className="text-2xl font-bold">Local</p>
              <p className="mt-1 text-xs text-neutral-500">
                Shops around you
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">Simple</p>
              <p className="mt-1 text-xs text-neutral-500">
                Easy shopping
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold">Together</p>
              <p className="mt-1 text-xs text-neutral-500">
                Support local stores
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[35px] bg-[#e9e2d7] p-8 md:p-12">
            <div className="flex justify-between text-xs font-semibold text-neutral-500">
              <span>THE LOCAL WAY</span>
              <span>01 / AASPIVO</span>
            </div>

            <div className="py-12 text-center">
              <div className="text-[130px]">🛍️</div>
              <h2 className="mt-6 text-4xl font-semibold tracking-tight">
                Shop closer.
                <br />
                Live better.
              </h2>
              <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-neutral-500">
                Bringing neighbourhood stores and customers
                closer together.
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-black/10 pt-5 text-xs text-neutral-500">
              <span>Discover your local world</span>
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="border-y border-black/5 bg-white py-12">
        <div className="mx-auto max-w-7xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
            Start exploring
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight">
            What are you looking for?
          </h2>

          <div className="mt-7 flex items-center gap-3 rounded-full border border-neutral-200 bg-[#f8f8f6] px-6 py-4 transition focus-within:border-orange-500">
            <Search className="text-neutral-400" size={20} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, categories or shops..."
              className="w-full bg-transparent text-sm outline-none"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-xs font-semibold text-orange-600"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
          Browse categories
        </p>

        <div className="mt-3 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Find your everyday essentials.
          </h2>
        </div>

        <div className="mt-8 flex gap-3 overflow-x-auto pb-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-6 py-3 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-neutral-900 text-white"
                  : "bg-white text-neutral-600 hover:bg-orange-50 hover:text-orange-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* NEARBY SHOPS */}
      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
              Your local marketplace
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Shops around you.
            </h2>

            <p className="mt-3 text-sm text-neutral-500">
              Discover businesses in your neighbourhood.
            </p>
          </div>

          <Link
            href="/shops"
            className="hidden text-sm font-semibold text-orange-600 hover:underline sm:block"
          >
            View all shops <ArrowUpRight className="inline" size={16} />
          </Link>
        </div>

        {filteredShops.length > 0 ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredShops.slice(0, 3).map((shop) => (
              <ShopCard key={shop.id} shop={shop} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl bg-white p-8 text-center text-sm text-neutral-500">
            No shops found.
          </p>
        )}
      </section>

      {/* PRODUCTS */}
      <section id="products" className="mt-16 bg-[#eeede8] py-20">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
                Popular products
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Good things, just nearby.
              </h2>

              <p className="mt-3 text-sm text-neutral-500">
                Explore sample products from local stores.
              </p>
            </div>

            <Link
              href="/shops"
              className="text-sm font-semibold text-orange-600 hover:underline"
            >
              Explore marketplace <ArrowRight className="inline" size={16} />
            </Link>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl bg-white p-8 text-center text-sm text-neutral-500">
              No products found. Try another search or category.
            </p>
          )}
        </div>
      </section>

      {/* WHY AASPIVO */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-600">
            The AASPIVO difference
          </p>

          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Local shopping.
            <br />
            A better experience.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: <Store size={25} />,
              title: "Discover local stores",
              description:
                "Find neighbourhood shops and explore what they offer.",
            },
            {
              icon: <Truck size={25} />,
              title: "Convenient shopping",
              description:
                "Explore products and place orders through one marketplace.",
            },
            {
              icon: <ShieldCheck size={25} />,
              title: "A connected community",
              description:
                "Help customers and local businesses connect more easily.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[25px] border border-black/5 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-orange-600">{item.icon}</div>
              <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-neutral-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SHOPKEEPER CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="overflow-hidden rounded-[32px] bg-neutral-900 px-8 py-14 text-white md:px-16 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-orange-300">
            For shopkeepers
          </p>

          <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Bring your local store into the digital world.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">
            Join AASPIVO and make your shop discoverable to
            customers in your neighbourhood.
          </p>

          <Link
            href="/register"
            className="mt-9 inline-flex items-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-900 transition hover:bg-orange-300"
          >
            Join AASPIVO <ArrowRight className="ml-2" size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
