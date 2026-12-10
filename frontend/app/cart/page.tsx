
"use client";

import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

import { useCart } from "../../components/CartContext";

export default function CartPage() {
  const {
    items,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-7xl px-5 py-12 pb-28 md:px-8 md:py-16">

        {/* PAGE HEADING */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e56b35]">
            Your selections
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-gray-900 sm:text-5xl">
            Your bag.
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Review your products before proceeding to checkout.
          </p>
        </div>

        {/* EMPTY CART */}
        {items.length === 0 ? (
          <div className="mt-10 rounded-[28px] border border-gray-100 bg-white px-6 py-20 text-center">
            <ShoppingBag
              className="mx-auto text-gray-300"
              size={48}
            />

            <h2 className="mt-6 text-2xl font-semibold text-gray-900">
              Your bag is waiting.
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Add something from a nearby store to get started.
            </p>

            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#e56b35]"
            >
              <ShoppingBag size={17} />
              Explore products
            </Link>
          </div>
        ) : (

          /* CART CONTENT */
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_360px]">

            {/* PRODUCT LIST */}
            <div className="space-y-4">

              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-wrap items-center gap-4 rounded-[22px] border border-black/[.06] bg-white p-4 transition hover:shadow-md sm:flex-nowrap"
                >

                  {/* PRODUCT IMAGE */}
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#f2eee7] text-4xl">
                    {item.emoji || "🛍️"}
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#e56b35]">
                      {item.category}
                    </p>

                    <h3 className="mt-1 truncate font-semibold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      ₹{Number(item.price).toFixed(2)} each
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Total: ₹
                      {(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* QUANTITY CONTROLS */}
                  <div className="flex items-center gap-2 rounded-full bg-[#f5f4f1] p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="rounded-full p-2 transition hover:bg-white"
                    >
                      <Minus size={14} />
                    </button>

                    <span className="w-5 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="rounded-full p-2 transition hover:bg-white"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* REMOVE */}
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={18} />
                  </button>

                </article>
              ))}

              {/* CLEAR CART */}
              <button
                type="button"
                onClick={clearCart}
                className="pt-3 text-xs font-semibold text-gray-500 underline transition hover:text-red-500"
              >
                Clear bag
              </button>
            </div>

            {/* ORDER SUMMARY */}
            <aside className="h-fit rounded-[25px] border border-black/[.05] bg-white p-6 lg:sticky lg:top-24">

              <h2 className="text-xl font-semibold text-gray-900">
                Order summary
              </h2>

              <div className="mt-6 flex justify-between border-b border-black/[.07] pb-4 text-sm text-gray-500">
                <span>Subtotal</span>

                <span className="font-semibold text-gray-900">
                  ₹{Number(subtotal).toFixed(2)}
                </span>
              </div>

              <div className="mt-4 flex justify-between text-sm text-gray-500">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="mt-6 flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>₹{Number(subtotal).toFixed(2)}</span>
              </div>

              {/* CHECKOUT BUTTON */}
              <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#e56b35] py-4 text-sm font-semibold text-white transition duration-200 hover:bg-[#cf5828] active:scale-[0.98]"
              >
                Proceed to Checkout
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-gray-200 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-orange-400 hover:text-orange-600"
              >
                <ShoppingCart size={16} />
                Continue Shopping
              </Link>

              <p className="mt-5 text-center text-[11px] leading-5 text-gray-400">
                Demo cart only. Payments and real orders are not connected yet.
              </p>

            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
