
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Shop } from "@/lib/data";

export default function ShopCard({ shop }: { shop?: Shop }) {
  // Prevent a runtime error if a shop is missing.
  if (!shop || !shop.id) {
    return null;
  }

  return (
    <Link
      href={`/shops?id=${shop.id}`}
      className="group block rounded-3xl border border-gray-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-4xl transition duration-300 group-hover:scale-105">
          {shop.emoji}
        </div>

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition group-hover:bg-orange-500 group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <h3 className="mt-5 text-lg font-bold text-gray-900 transition group-hover:text-orange-600">
        {shop.name}
      </h3>

      <p className="mt-1 text-sm text-gray-500">{shop.category}</p>

      <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
        {shop.description}
      </p>

      <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-medium text-gray-600">
        <MapPin size={15} className="text-orange-500" />
        {shop.distance} away
      </div>
    </Link>
  );
}
