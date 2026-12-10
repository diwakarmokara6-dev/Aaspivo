
"use client";

import { PackageSearch } from "lucide-react";
import type { Product } from "../lib/data";
import ProductCard from "./ProductCard";

type ShopProductGridProps = {
  products: Product[];
};

export default function ShopProductGrid({
  products,
}: ShopProductGridProps) {
  return (
    <section className="mt-12">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
          Product collection
        </p>

        <h2 className="mt-2 text-2xl font-black text-gray-950 sm:text-3xl">
          Explore products
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Browse products available in this demo catalogue.
        </p>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <PackageSearch size={28} />
          </div>

          <h3 className="mt-5 text-lg font-bold text-gray-950">
            No matching products yet
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Products for this category have not been added to the demo catalogue.
          </p>
        </div>
      )}
    </section>
  );
}
