
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Store,
  Package,
  ShoppingBag,
  IndianRupee,
  PlusCircle,
} from "lucide-react";

export default function ShopkeeperDashboard() {
  const [shop, setShop] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    try {
      const shops = JSON.parse(
        localStorage.getItem("aaspivo-shopkeepers") || "[]"
      );
      const savedProducts = JSON.parse(
        localStorage.getItem("aaspivo-shop-products") || "[]"
      );
      const savedOrders = JSON.parse(
        localStorage.getItem("aaspivo-orders") || "[]"
      );

      setShop(shops[0] || null);
      setProducts(Array.isArray(savedProducts) ? savedProducts : []);
      setOrders(Array.isArray(savedOrders) ? savedOrders : []);
    } catch {
      console.error("Unable to load dashboard data");
    }
  }, []);

  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const stats = [
    { label: "Products", value: products.length, icon: Package },
    { label: "Orders", value: orders.length, icon: ShoppingBag },
    { label: "Demo Order Value", value: `₹${revenue}`, icon: IndianRupee },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="max-w-7xl mx-auto px-5 py-10">
        <h1 className="text-3xl font-bold">Shopkeeper Dashboard</h1>
        <p className="text-gray-600 mt-2 mb-8">
          Manage your AASPIVO shop.
        </p>

        <div className="bg-white border rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-orange-50 p-4 rounded-xl">
              <Store className="text-orange-600" size={35} />
            </div>
            <div>
              <h2 className="text-xl font-bold">
                {shop?.name || "Your Shop"}
              </h2>
              <p className="text-gray-500">
                {shop?.category || "Register your shop to get started"}
              </p>
              {shop && (
                <p className="text-sm text-yellow-700 mt-1">
                  {shop.status}
                </p>
              )}
            </div>
          </div>

          {!shop && (
            <Link
              href="/shopkeeper/register"
              className="inline-block mt-5 bg-orange-600 text-white px-5 py-2 rounded-lg"
            >
              Register Your Shop
            </Link>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white border rounded-xl p-6">
                <Icon className="text-orange-600 mb-4" size={28} />
                <p className="text-gray-500">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 mt-8">
          <Link
            href="/shopkeeper/products"
            className="flex items-center gap-2 bg-orange-600 text-white px-5 py-3 rounded-lg"
          >
            <PlusCircle size={19} /> Manage Products
          </Link>

          <Link
            href="/orders"
            className="border bg-white px-5 py-3 rounded-lg"
          >
            View Demo Orders
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          This dashboard currently displays demonstration data stored in
          this browser. Real shop-specific orders and revenue will be
          connected through the backend later.
        </p>
      </section>

      <Footer />
    </main>
  );
}
