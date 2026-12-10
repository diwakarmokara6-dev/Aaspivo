"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";

import ProductCard from "../../components/ProductCard";
import { useWishlist } from "../../components/WishlistContext";

export default function WishlistPage() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-orange-600">
              <Heart size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Your favourites
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              My Wishlist
            </h1>

            <p className="mt-2 text-gray-500">
              Keep the products you love in one place.
            </p>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="flex items-center gap-2 rounded-full border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              <Trash2 size={16} />
              Clear Wishlist
            </button>
          )}
        </div>

        {/* Product count */}
        {items.length > 0 && (
          <p className="mb-6 text-sm text-gray-500">
            {items.length} saved{" "}
            {items.length === 1 ? "product" : "products"}
          </p>
        )}

        {/* Wishlist products */}
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-white px-6 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
              <Heart
                size={36}
                className="text-orange-500"
              />
            </div>

            <h2 className="text-2xl font-bold text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
              Explore nearby products and save the ones you like.
              They will appear here.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <ShoppingBag size={17} />
              Explore Products
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}