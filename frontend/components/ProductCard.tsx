"use client";

import Link from "next/link";
import { ShoppingCart, ArrowUpRight } from "lucide-react";

import type { Product } from "../lib/data";
import { useCart } from "./CartContext";
import WishlistButton from "./WishlistButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl">
      {/* Product image / emoji */}
      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#fff7ed]">
        <span className="text-7xl transition-transform duration-500 group-hover:scale-110">
          {product.emoji || "🛍️"}
        </span>

        <div className="absolute right-3 top-3">
          <WishlistButton product={product} />
        </div>

        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm">
          {product.category}
        </span>
      </div>

      {/* Product information */}
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-base font-semibold text-gray-900">
            {product.name}
          </h3>
        </div>

        <p className="mb-4 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {product.description || "Discover this product near you."}
        </p>

        <div className="flex items-center justify-between gap-2">
          <p className="text-lg font-bold text-gray-900">
            ₹{Number(product.price).toFixed(2)}
          </p>

          <Link
            href={`/product?id=${encodeURIComponent(product.id)}`}
            aria-label={`View ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#f97316] px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-[#ea580c] active:scale-[0.98]"
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>
      </div>
    </article>
  );
}