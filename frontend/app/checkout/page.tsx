
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, PackageCheck, ShieldCheck } from "lucide-react";

import { useCart } from "../../components/CartContext";
import {
  getAddresses,
  saveOrders,
  getOrders,
  type CustomerAddress,
  type CustomerOrder,
} from "../../lib/orders";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();

  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    const saved = getAddresses();
    setAddresses(saved);

    if (saved.length > 0) {
      setSelectedAddress(saved[0].id);
    }
  }, []);

  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 30;
  const total = subtotal + deliveryFee;

  function placeOrder() {
    const address = addresses.find((item) => item.id === selectedAddress);

    if (!items.length || !address) return;

    setPlacing(true);

    const order: CustomerOrder = {
      id: `ASP${Date.now().toString().slice(-8)}`,
      date: new Date().toISOString(),
      status: "Confirmed",
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        emoji: item.emoji,
      })),
      total,
      address,
      paymentMethod,
    };

    const previousOrders = getOrders();
    saveOrders([order, ...previousOrders]);
    clearCart();

    router.push(`/order-success?id=${encodeURIComponent(order.id)}`);
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf9f6] px-5 text-center">
        <PackageCheck size={45} className="text-orange-500" />
        <h1 className="mt-5 text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-gray-500">Add products before proceeding to checkout.</p>
        <Link href="/" className="mt-6 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white">
          Explore products
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-6xl px-5 py-10 pb-28 md:px-8 md:py-14">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600">
          <ArrowLeft size={16} /> Back to cart
        </Link>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-gray-900">Checkout</h1>
        <p className="mt-2 text-sm text-gray-500">Review your delivery and order details.</p>

        <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-7">
            <section className="rounded-3xl border border-gray-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <MapPin className="text-orange-500" />
                <h2 className="text-lg font-semibold">Delivery address</h2>
              </div>

              {addresses.length ? (
                <div className="mt-5 space-y-3">
                  {addresses.map((address) => (
                    <label key={address.id} className={`flex cursor-pointer gap-3 rounded-2xl border p-4 ${selectedAddress === address.id ? "border-orange-500 bg-orange-50/50" : "border-gray-200"}`}>
                      <input type="radio" name="address" checked={selectedAddress === address.id} onChange={() => setSelectedAddress(address.id)} className="mt-1 accent-orange-500" />
                      <span>
                        <span className="block text-sm font-semibold">{address.type} · {address.name}</span>
                        <span className="mt-1 block text-xs leading-5 text-gray-500">{address.house}, {address.area}, {address.city}, {address.state} - {address.pincode}</span>
                        <span className="mt-1 block text-xs text-gray-500">{address.phone}</span>
                      </span>
                    </label>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl bg-orange-50 p-5">
                  <p className="text-sm text-gray-700">You haven't saved a delivery address yet.</p>
                  <Link href="/addresses" className="mt-3 inline-block text-sm font-semibold text-orange-600">Add delivery address →</Link>
                </div>
              )}

              <Link href="/addresses" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-600">
                + Manage addresses
              </Link>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold">Payment method</h2>
              <div className="mt-5 space-y-3">
                {["Cash on Delivery", "Online Payment (Demo)"].map((method) => (
                  <label key={method} className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4">
                    <input type="radio" name="payment" checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="accent-orange-500" />
                    <span className="text-sm font-medium text-gray-700">{method}</span>
                  </label>
                ))}
              </div>
              <p className="mt-4 text-xs text-gray-400">Payment gateway integration will be added during backend development.</p>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold">Your items</h2>
              <div className="mt-5 divide-y divide-gray-100">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-xs text-gray-500">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500"><span>Delivery</span><span>{deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span></div>
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-base font-bold"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
              </div>
            </div>

            <button
              type="button"
              disabled={!selectedAddress || placing}
              onClick={placeOrder}
              className="mt-7 w-full rounded-full bg-orange-500 py-4 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {placing ? "Placing order..." : "Place Demo Order"}
            </button>

            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
              <ShieldCheck size={15} /> Demo checkout · No real payment
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
