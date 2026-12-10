
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Plus, Trash2, Home, Briefcase, ArrowLeft } from "lucide-react";

import {
  getAddresses,
  saveAddresses,
  type CustomerAddress,
} from "../../lib/orders";

const emptyForm = {
  name: "",
  phone: "",
  house: "",
  area: "",
  city: "",
  state: "",
  pincode: "",
  type: "Home" as CustomerAddress["type"],
};

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    setAddresses(getAddresses());
  }, []);

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newAddress: CustomerAddress = {
      ...form,
      id: `address-${Date.now()}`,
    };

    const updated = [...addresses, newAddress];
    setAddresses(updated);
    saveAddresses(updated);
    setForm(emptyForm);
    setShowForm(false);
  }

  function removeAddress(id: string) {
    const updated = addresses.filter((address) => address.id !== id);
    setAddresses(updated);
    saveAddresses(updated);
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">
      <section className="mx-auto max-w-5xl px-5 py-10 pb-28 md:px-8 md:py-14">
        <Link href="/profile" className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600">
          <ArrowLeft size={16} /> Back to profile
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
              Delivery information
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">
              My Addresses
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage the places where you receive your orders.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <Plus size={17} />
            Add address
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSave} className="mt-8 grid gap-5 rounded-3xl border border-gray-200 bg-white p-6 sm:grid-cols-2">
            <h2 className="text-lg font-semibold sm:col-span-2">New delivery address</h2>

            {([
              ["name", "Full name"],
              ["phone", "Mobile number"],
              ["house", "House / Flat / Building"],
              ["area", "Street / Area"],
              ["city", "City"],
              ["state", "State"],
              ["pincode", "PIN code"],
            ] as const).map(([key, label]) => (
              <label key={key} className="block">
                <span className="mb-2 block text-xs font-semibold text-gray-600">{label}</span>
                <input
                  required
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-3 text-sm outline-none focus:border-orange-500"
                />
              </label>
            ))}

            <label className="block">
              <span className="mb-2 block text-xs font-semibold text-gray-600">Address type</span>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as CustomerAddress["type"] })}
                className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] px-4 py-3 text-sm"
              >
                <option>Home</option>
                <option>Work</option>
                <option>Other</option>
              </select>
            </label>

            <div className="flex flex-wrap gap-3 sm:col-span-2">
              <button type="submit" className="rounded-full bg-orange-500 px-7 py-3 text-sm font-semibold text-white hover:bg-orange-600">
                Save address
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="rounded-full border border-gray-200 px-7 py-3 text-sm font-semibold text-gray-600">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {addresses.map((address) => (
            <article key={address.id} className="rounded-3xl border border-gray-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-50 text-orange-600">
                    {address.type === "Work" ? <Briefcase size={20} /> : <Home size={20} />}
                  </span>
                  <div>
                    <h2 className="font-semibold text-gray-900">{address.type}</h2>
                    <p className="text-xs text-gray-500">{address.name}</p>
                  </div>
                </div>
                <button type="button" onClick={() => removeAddress(address.id)} aria-label="Delete address" className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-red-500">
                  <Trash2 size={18} />
                </button>
              </div>

              <p className="mt-5 text-sm leading-6 text-gray-600">
                {address.house}, {address.area}, {address.city}, {address.state} - {address.pincode}
              </p>
              <p className="mt-2 text-sm text-gray-500">Mobile: {address.phone}</p>
            </article>
          ))}
        </div>

        {addresses.length === 0 && !showForm && (
          <div className="mt-10 rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <MapPin size={36} className="mx-auto text-orange-500" />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">No addresses saved</h2>
            <p className="mt-2 text-sm text-gray-500">Add your delivery address to make checkout easier.</p>
            <button onClick={() => setShowForm(true)} className="mt-6 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white">
              Add your first address
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
