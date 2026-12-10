
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Package, MapPin } from "lucide-react";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("aaspivo-current-order");
    if (saved) {
      try {
        setOrder(JSON.parse(saved));
      } catch {
        sessionStorage.removeItem("aaspivo-current-order");
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="max-w-3xl mx-auto px-5 py-12">
        {!order ? (
          <div className="bg-white border rounded-xl p-8 text-center">
            <h1 className="text-2xl font-bold mb-3">No order found</h1>
            <Link href="/" className="text-orange-600">Continue Shopping</Link>
          </div>
        ) : (
          <div className="bg-white border rounded-2xl p-8">
            <div className="text-center">
              <CheckCircle size={65} className="mx-auto text-green-600 mb-4" />
              <h1 className="text-3xl font-bold">Order Placed!</h1>
              <p className="text-gray-600 mt-2">
                Thank you for shopping with AASPIVO.
              </p>
              <p className="mt-4 font-semibold">
                Order ID: {order.orderId}
              </p>
            </div>

            <hr className="my-7" />

            <h2 className="font-bold text-xl mb-4 flex gap-2 items-center">
              <Package className="text-orange-600" /> Order Details
            </h2>

            {order.items.map((item: any, index: number) => (
              <div key={`${item.name}-${index}`} className="flex justify-between py-3 border-b">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <div className="flex justify-between font-bold text-xl py-5">
              <span>Total</span>
              <span className="text-orange-600">₹{order.total}</span>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-2">
              <h3 className="font-semibold flex gap-2 items-center">
                <MapPin size={18} /> Delivery Details
              </h3>
              <p>{order.customer.name}</p>
              <p>{order.customer.phone}</p>
              <p>{order.customer.address}, {order.customer.city} - {order.customer.pincode}</p>
              <p className="text-sm text-gray-600">
                Payment: {order.paymentMethod.toUpperCase()}
              </p>
              <p className="text-sm text-gray-600">
                Status: {order.status}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-7">
              <Link href="/orders" className="flex-1 text-center bg-orange-600 text-white py-3 rounded-lg">
                View My Orders
              </Link>
              <Link href="/" className="flex-1 text-center border py-3 rounded-lg">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
