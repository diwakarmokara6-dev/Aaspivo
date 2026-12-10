
"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Store } from "lucide-react";

import { shops, products } from "../../../lib/data";
import ShopDetailsHeader from "../../../components/ShopDetailsHeader";
import ShopProductGrid from "../../../components/ShopProductGrid";
import ShopSortBar, {
  type ShopSortOption,
} from "../../../components/ShopSortBar";

function normalizeCategory(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/ies$/, "y")
    .replace(/s$/, "");
}

export default function ShopDetailsPage() {
  const params = useParams<{ id: string }>();
  const [sortBy, setSortBy] = useState<ShopSortOption>("recommended");

  const shop = shops.find((item) => item.id === params.id);

  const shopProducts = useMemo(() => {
    if (!shop) return [];

    const matchingProducts = products.filter(
      (product) =>
        normalizeCategory(product.category) ===
        normalizeCategory(shop.category)
    );

    if (sortBy === "price-low") {
      matchingProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      matchingProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      matchingProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    return matchingProducts;
  }, [shop, sortBy]);

  if (!shop) {
    return (
      <main className="min-h-[65vh] bg-[#fffaf5] px-5 py-20">
        <div className="mx-auto max-w-xl rounded-3xl border border-gray-100 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <Store size={28} />
          </div>

          <h1 className="mt-5 text-2xl font-black text-gray-950">
            Shop not found
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            This shop may not exist in the current demo data.
          </p>

          <Link
            href="/shops"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
          >
            <ArrowLeft size={16} />
            Back to shops
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf5]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <ShopDetailsHeader shop={shop} />

        <div className="mt-12">
          <ShopSortBar
            value={sortBy}
            onChange={setSortBy}
            resultCount={shopProducts.length}
          />
        </div>

        <ShopProductGrid products={shopProducts} />

        <p className="mt-8 rounded-2xl bg-orange-50 p-4 text-xs leading-6 text-orange-800">
          This is a frontend demonstration. Products are matched by
          category from the sample catalogue; they are not yet linked
          to individual shop inventory.
        </p>
      </div>
    </main>
  );
}
