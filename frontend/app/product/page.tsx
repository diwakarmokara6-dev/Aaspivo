
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, ShoppingBag, Truck } from "lucide-react";
import { products } from "@/lib/data";
import { useCart } from "@/components/CartContext";
import type { Product } from "@/lib/data";

export default function ProductPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const selectedProduct = products.find(
      (item) => item.id === productId
    );

    setProduct(selectedProduct ?? null);
  }, []);

  if (!product) {
    return (
      <div className="page-shell">
        <div className="rounded-3xl bg-gray-50 px-6 py-20 text-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Product not found
          </h1>
          <p className="mt-3 text-gray-500">
            Please select a product from our product collection.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-500"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
  };

  return (
    <div className="page-shell">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
      >
        <ArrowLeft size={17} />
        Back to products
      </Link>

      <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="flex aspect-square items-center justify-center rounded-[32px] bg-orange-50">
          <span className="text-9xl md:text-[150px]">{product.emoji}</span>
        </div>

        <div>
          <span className="inline-flex rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-700">
            {product.category}
          </span>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-gray-950 md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 leading-8 text-gray-500">
            {product.description}
          </p>

          <p className="mt-8 text-3xl font-black text-gray-950">
            ₹{product.price}
          </p>

          <button
            type="button"
            onClick={handleAddToCart}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-gray-950 px-7 py-4 font-bold text-white transition hover:bg-orange-500 sm:w-auto"
          >
            {added ? <Check size={19} /> : <ShoppingBag size={19} />}
            {added ? "Added to cart" : "Add to cart"}
          </button>

          <div className="mt-8 space-y-4 border-t border-gray-100 pt-7">
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Truck size={19} className="text-orange-500" />
              Delivery options depend on the selected local shop.
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Check size={19} className="text-orange-500" />
              Support neighbourhood businesses.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
