
"use client";

import { ArrowDownUp } from "lucide-react";

export type ShopSortOption = "recommended" | "price-low" | "price-high" | "name";

type ShopSortBarProps = {
  value: ShopSortOption;
  onChange: (value: ShopSortOption) => void;
  resultCount: number;
};

export default function ShopSortBar({
  value,
  onChange,
  resultCount,
}: ShopSortBarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-gray-500">
        <span className="font-bold text-gray-900">{resultCount}</span>{" "}
        products displayed
      </p>

      <label className="flex items-center gap-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-gray-500">
          <ArrowDownUp size={15} />
          Sort by
        </span>

        <select
          value={value}
          onChange={(event) =>
            onChange(event.target.value as ShopSortOption)
          }
          className="min-w-40 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-semibold text-gray-800 outline-none transition focus:border-orange-400"
        >
          <option value="recommended">Recommended</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </label>
    </div>
  );
}
