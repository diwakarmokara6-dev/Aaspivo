
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Banknote, Smartphone, CreditCard, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/components/CartContext";

type PaymentMethod = "cod" | "upi" | "online";

export default function PaymentPage() {
  const router = useRouter();
  const { items } = useCart();

  const [method, setMethod] = useState<PaymentMethod>("cod");
  const [upiId, setUpiId] = useState("");
  const [checkout, setCheckout] = useState<{
    name: string;
    phone: string;
    address: string;
    city: string;
    pincode: string;
    instructions: string;
    total: number;
  } | null>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("aaspivo-checkout");
    if (saved) {
      try {
        setCheckout(JSON.parse(saved));
      } catch {
        sessionStorage.removeItem("aaspivo-checkout");
      }
    }
  }, []);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function placeOrder() {
    if (!checkout || items.length === 0) {
      alert("Please complete checkout first.");
      router.push("/cart");
      return;
    }

    if (method === "upi" && !/^[\w.-]+@[\w.-]+$/.test(upiId)) {
      alert("Please enter a valid UPI ID.");
      return;
    }

    const order = {
      orderId: "AAS" + Date.now().toString().slice(-8),
      customer: checkout,
      items,
      total,
      paymentMethod: method,
      status: "Order Placed",
      date: new Date().toLocaleString(),
    };

    const previousOrders = JSON.parse(
      localStorage.getItem("aaspivo-orders") || "[]"
    );

    localStorage.setItem(
      "aaspivo-orders",
      JSON.stringify([order, ...previousOrders])
    );

    sessionStorage.setItem("aaspivo-current-order", JSON.stringify(order));

    router.push("/order-confirmation");
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="max-w-5xl mx-auto px-5 py-10">
        <Link href="/checkout" className="flex items-center gap-2 text-orange-600 mb-6">
          <ArrowLeft size={18} /> Back to Checkout
        </Link>

        <h1 className="text-3xl font-bold mb-2">Choose Payment Method</h1>
        <p className="text-gray-600 mb-8">Select how you want to pay.</p>

        {!checkout ? (
          <div className="bg-white border rounded-xl p-6">
            <p className="mb-4">Your checkout details were not found.</p>
            <Link href="/checkout" className="text-orange-600 font-semibold">
              Return to Checkout
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-white border rounded-xl p-6">
              <h2 className="text-xl font-bold mb-5">Payment Options</h2>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setMethod("cod")}
                  className={`w-full border rounded-xl p-4 flex items-center gap-4 text-left ${
                    method === "cod" ? "border-orange-600 bg-orange-50" : ""
                  }`}
                >
                  <Banknote className="text-orange-600" />
                  <div>
                    <p className="font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-gray-500">Pay when your order arrives</p>
                  </div>
                  <span className="ml-auto">{method === "cod" ? "●" : "○"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod("upi")}
                  className={`w-full border rounded-xl p-4 flex items-center gap-4 text-left ${
                    method === "upi" ? "border-orange-600 bg-orange-50" : ""
                  }`}
                >
                  <Smartphone className="text-orange-600" />
                  <div>
                    <p className="font-semibold">UPI Payment</p>
                    <p className="text-sm text-gray-500">Google Pay, PhonePe, Paytm etc.</p>
                  </div>
                  <span className="ml-auto">{method === "upi" ? "●" : "○"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod("online")}
                  className={`w-full border rounded-xl p-4 flex items-center gap-4 text-left ${
                    method === "online" ? "border-orange-600 bg-orange-50" : ""
                  }`}
                >
                  <CreditCard className="text-orange-600" />
                  <div>
                    <p className="font-semibold">Online Payment</p>
                    <p className="text-sm text-gray-500">Card / Net Banking (demo)</p>
                  </div>
                  <span className="ml-auto">{method === "online" ? "●" : "○"}</span>
                </button>
              </div>

              {method === "upi" && (
                <div className="mt-5">
                  <label className="block font-medium mb-2">UPI ID</label>
                  <input
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="example@upi"
                    className="w-full border rounded-lg p-3 text-gray-900"
                  />
                </div>
              )}

              {method === "online" && (
                <p className="mt-5 bg-yellow-50 text-yellow-800 p-4 rounded-lg text-sm">
                  Online payment gateway integration will be added later.
                  This option is currently a demonstration only.
                </p>
              )}

              <button
                onClick={placeOrder}
                className="w-full mt-7 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg"
              >
                Place Order
              </button>

              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <ShieldCheck size={17} /> Demo checkout — no payment is collected
              </div>
            </div>

            <aside className="bg-white border rounded-xl p-6 h-fit">
              <h2 className="font-bold text-xl mb-4">Order Summary</h2>
              <p className="text-sm text-gray-600 mb-2">Delivering to</p>
              <p className="font-semibold">{checkout.name}</p>
              <p className="text-sm text-gray-600">{checkout.address}</p>
              <p className="text-sm text-gray-600">
                {checkout.city} - {checkout.pincode}
              </p>
              <hr className="my-5" />
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.name} className="flex justify-between gap-3 text-sm">
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <hr className="my-5" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-orange-600">₹{total}</span>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
