
"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Store } from "lucide-react";

export default function ShopkeeperRegisterPage() {
  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Groceries");
  const [address, setAddress] = useState("");

  function registerShop(e: React.FormEvent) {
    e.preventDefault();

    const shop = {
      id: Date.now(),
      name,
      owner,
      phone,
      email,
      category,
      address,
      status: "Pending Approval",
    };

    const existing = JSON.parse(
      localStorage.getItem("aaspivo-shopkeepers") || "[]"
    );

    localStorage.setItem(
      "aaspivo-shopkeepers",
      JSON.stringify([shop, ...existing])
    );

    alert("Shop registration saved as a demo!");
    setName("");
    setOwner("");
    setPhone("");
    setEmail("");
    setAddress("");
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="max-w-2xl mx-auto px-5 py-10">
        <div className="text-center mb-7">
          <Store size={45} className="mx-auto text-orange-600 mb-3" />
          <h1 className="text-3xl font-bold">Register Your Shop</h1>
          <p className="text-gray-600 mt-2">
            Bring your local business to AASPIVO.
          </p>
        </div>

        <form onSubmit={registerShop} className="bg-white border rounded-xl p-6 space-y-5">
          <div>
            <label className="block font-medium mb-2">Shop Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Enter shop name"
              className="w-full border rounded-lg p-3 text-gray-900" />
          </div>

          <div>
            <label className="block font-medium mb-2">Owner Name</label>
            <input required value={owner} onChange={(e) => setOwner(e.target.value)}
              placeholder="Enter owner name"
              className="w-full border rounded-lg p-3 text-gray-900" />
          </div>

          <div>
            <label className="block font-medium mb-2">Mobile Number</label>
            <input required type="tel" pattern="[0-9]{10}" maxLength={10}
              value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit mobile number"
              className="w-full border rounded-lg p-3 text-gray-900" />
          </div>

          <div>
            <label className="block font-medium mb-2">Email</label>
            <input required type="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border rounded-lg p-3 text-gray-900" />
          </div>

          <div>
            <label className="block font-medium mb-2">Shop Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg p-3 text-gray-900">
              <option>Groceries</option>
              <option>Fruits & Vegetables</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Medical</option>
              <option>Bakery</option>
              <option>Home & Furniture</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2">Shop Address</label>
            <textarea required rows={3} value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter complete shop address"
              className="w-full border rounded-lg p-3 text-gray-900" />
          </div>

          <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold">
            Register Shop
          </button>

          <p className="text-sm text-gray-500 text-center">
            Already registered? <Link href="/login" className="text-orange-600">Login</Link>
          </p>
        </form>
      </section>

      <Footer />
    </main>
  );
}
