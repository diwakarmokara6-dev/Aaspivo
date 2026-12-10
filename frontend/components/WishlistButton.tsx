"use client";

import { Heart } from "lucide-react";
import type { Product } from "../lib/data";
import { useWishlist } from "./WishlistContext";

interface WishlistButtonProps {
  product: Product;
  className?: string;
}

export default function WishlistButton({
  product,
  className = "",
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();

  const saved = isInWishlist(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(product)}
      aria-label={
        saved ? "Remove from wishlist" : "Add to wishlist"
      }
      aria-pressed={saved}
      title={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:scale-110 hover:border-orange-400 ${className}`}
    >
      <Heart
        size={19}
        className={
          saved
            ? "fill-orange-500 text-orange-500"
            : "text-gray-600"
        }
      />
    </button>
  );
}