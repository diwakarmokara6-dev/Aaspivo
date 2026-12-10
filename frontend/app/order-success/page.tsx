
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Package, ShoppingBag } from "lucide-react";
import { getOrders, CustomerOrder } from "../../lib/orders";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("id");

  const [order, setOrder] = useState<CustomerOrder | null>(null);

  useEffect(() => {
    if (!orderId) return;

    const orders = getOrders();
    const foundOrder = orders.find((item) => item.id === orderId);

    setOrder(foundOrder ?? null);
  }, [orderId]);

  return (
    <main className="min-h-screen bg-[#faf8f3] px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-600">
          Order placed
        </p>

        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Thank you for your order!
        </h1>

        <p className="mx-auto mb-8 max-w-md text-gray-500">
          Your order has been placed successfully. You can view its details
          and status from your orders page.
        </p>

        {orderId && (
          <div className="mb-8 rounded-2xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">Order ID</p>
            <p className="mt-1 break-all font-semibold text-gray-900">
              {orderId}
            </p>

            {order && (
              <p className="mt-3 text-lg font-bold text-[#e87524]">
                Total: ₹{order.total}
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/orders"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e87524] px-6 py-3 font-semibold text-white transition hover:bg-[#cf641c]"
          >
            <Package size={18} />
            View My Orders
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-50"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400">
          AASPIVO demo order confirmation
        </p>
      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#faf8f3]">
          <p className="text-gray-500">Loading order confirmation...</p>
        </main>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
}
