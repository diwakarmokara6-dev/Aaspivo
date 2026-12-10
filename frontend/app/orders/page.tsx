
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, ArrowRight, ShoppingBag, Clock } from "lucide-react";

import { getOrders, type CustomerOrder } from "../../lib/orders";

export default function OrdersPage() {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);

  useEffect(() => {
    setOrders(getOrders());
  }, []);

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-5xl px-5 py-12 pb-28 md:px-8 md:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
          Your shopping activity
        </p>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          My Orders
        </h1>

        <p className="mt-3 text-sm text-gray-500">
          View your orders and check their current status.
        </p>

        {orders.length > 0 ? (
          <div className="mt-9 space-y-5">
            {orders.map((order) => (
              <article key={order.id} className="rounded-3xl border border-gray-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
                  <div>
                    <p className="text-xs text-gray-400">Order ID</p>
                    <h2 className="mt-1 font-semibold text-gray-900">{order.id}</h2>
                    <p className="mt-1 text-xs text-gray-500">{formatDate(order.date)}</p>
                  </div>

                  <span className="rounded-full bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
                    {order.status}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
                  <div className="flex flex-wrap gap-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2">
                        <span className="text-2xl">{item.emoji}</span>
                        <div>
                          <p className="max-w-32 truncate text-xs font-semibold text-gray-800">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Order total</p>
                    <p className="mt-1 text-lg font-bold text-gray-900">₹{order.total.toFixed(2)}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
                  <p className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock size={15} /> {order.paymentMethod}
                  </p>
                  <Link href={`/order-success?id=${encodeURIComponent(order.id)}`} className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700">
                    View order <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <Package size={42} className="mx-auto text-orange-500" />
            <h2 className="mt-5 text-xl font-semibold text-gray-900">No orders yet</h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              When you place an order, it will appear here so you can easily find it later.
            </p>
            <Link href="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
              <ShoppingBag size={17} /> Start shopping
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
