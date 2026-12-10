
"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Store } from "lucide-react";
import type { Shop } from "../lib/data";

type ShopDetailsHeaderProps = {
  shop: Shop;
};

export default function ShopDetailsHeader({
  shop,
}: ShopDetailsHeaderProps) {
  return (
    <section className="overflow-hidden rounded-[30px] border border-orange-100 bg-white">
      <div className="bg-gradient-to-br from-orange-100 via-orange-50 to-white p-7 sm:p-10">
        <Link
          href="/shops"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-orange-600"
        >
          <ArrowLeft size={17} />
          All shops
        </Link>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-white text-5xl shadow-sm">
            {shop.emoji || "🏪"}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
              Local business
            </p>

            <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
              {shop.name}
            </h1>

            <p className="mt-2 text-sm font-medium text-gray-600">
              {shop.category}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <MapPin size={19} />
          </span>

          <div>
            <p className="text-xs text-gray-400">Distance</p>
            <p className="mt-1 text-sm font-bold text-gray-900">
              {shop.distance || "Not available"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
            <Store size={19} />
          </span>

          <div>
            <p className="text-xs text-gray-400">Shop category</p>
            <p className="mt-1 text-sm font-bold text-gray-900">
              {shop.category}
            </p>
          </div>
        </div>

        <p className="text-sm leading-7 text-gray-600 sm:col-span-2">
          {shop.description}
        </p>
      </div>
    </section>
  );
}
